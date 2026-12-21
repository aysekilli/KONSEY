import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, PhoneOff, Volume2 } from 'lucide-react';
import { emitAck, socket } from '../socket';

interface VoiceBarProps {
  playerId: string;
  voiceParticipantIds: string[];
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun.cloudflare.com:3478' },
  ],
};

export const VoiceBar: React.FC<VoiceBarProps> = ({ playerId, voiceParticipantIds }) => {
  const [joined, setJoined] = useState(false);
  const [muted, setMuted] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [audioBlocked, setAudioBlocked] = useState(false);

  const joinedRef = useRef(false);
  const localStreamRef = useRef<MediaStream | null>(null);
  const peersRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const pendingCandidatesRef = useRef<Map<string, RTCIceCandidateInit[]>>(new Map());
  const iceRestartedRef = useRef<Set<string>>(new Set());
  const audioContainerRef = useRef<HTMLDivElement | null>(null);
  const audioElementsRef = useRef<Map<string, HTMLAudioElement>>(new Map());

  const cleanupPeer = (peerId: string) => {
    const pc = peersRef.current.get(peerId);
    if (pc) {
      pc.close();
      peersRef.current.delete(peerId);
    }
    pendingCandidatesRef.current.delete(peerId);
    iceRestartedRef.current.delete(peerId);
    const audio = audioElementsRef.current.get(peerId);
    if (audio) {
      audio.srcObject = null;
      audio.remove();
      audioElementsRef.current.delete(peerId);
    }
  };

  const cleanupAll = () => {
    for (const peerId of Array.from(peersRef.current.keys())) {
      cleanupPeer(peerId);
    }
    pendingCandidatesRef.current.clear();
    iceRestartedRef.current.clear();
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
  };

  const createPeerConnection = (peerId: string, initiator: boolean): RTCPeerConnection => {
    const existing = peersRef.current.get(peerId);
    if (existing) return existing;

    const pc = new RTCPeerConnection(RTC_CONFIG);
    peersRef.current.set(peerId, pc);

    if (localStreamRef.current) {
      for (const track of localStreamRef.current.getTracks()) {
        pc.addTrack(track, localStreamRef.current);
      }
    }

    pc.onicecandidate = (ev) => {
      if (ev.candidate) {
        socket.emit('voice:signal', {
          toPlayerId: peerId,
          signal: { type: 'candidate', candidate: ev.candidate },
        });
      }
    };

    pc.oniceconnectionstatechange = () => {
      if (pc.iceConnectionState === 'failed') {
        if (!iceRestartedRef.current.has(peerId)) {
          iceRestartedRef.current.add(peerId);
          pc.restartIce();
        } else {
          setVoiceError('Ses bağlantısı kurulamadı.');
        }
      } else if (pc.iceConnectionState === 'connected' || pc.iceConnectionState === 'completed') {
        setVoiceError(null);
      }
    };

    pc.ontrack = (ev) => {
      const stream = ev.streams[0] ?? new MediaStream([ev.track]);
      let audio = audioElementsRef.current.get(peerId);
      if (!audio) {
        audio = document.createElement('audio');
        audio.autoplay = true;
        audio.setAttribute('playsinline', 'true');
        audio.volume = 1;
        audioElementsRef.current.set(peerId, audio);
        audioContainerRef.current?.appendChild(audio);
      }
      audio.srcObject = stream;
      audio.play().catch(() => {
        setAudioBlocked(true);
      });
    };

    if (initiator) {
      pc.createOffer()
        .then((offer) => pc.setLocalDescription(offer).then(() => offer))
        .then((offer) => {
          socket.emit('voice:signal', {
            toPlayerId: peerId,
            signal: { type: 'sdp', sdp: offer },
          });
        })
        .catch(() => {
          // ignore offer failure
        });
    }

    return pc;
  };

  useEffect(() => {
    const onPeerLeft = ({ playerId: peerId }: { playerId: string }) => {
      if (!joinedRef.current) return;
      cleanupPeer(peerId);
    };

    const onSignal = async ({
      fromPlayerId,
      signal,
    }: {
      fromPlayerId: string;
      signal:
        | { type: 'sdp'; sdp: RTCSessionDescriptionInit }
        | { type: 'candidate'; candidate: RTCIceCandidateInit };
    }) => {
      if (!joinedRef.current || fromPlayerId === playerId) return;
      const pc = createPeerConnection(fromPlayerId, false);
      try {
        if (signal.type === 'sdp') {
          await pc.setRemoteDescription(new RTCSessionDescription(signal.sdp));
          const queued = pendingCandidatesRef.current.get(fromPlayerId);
          if (queued && queued.length > 0) {
            pendingCandidatesRef.current.delete(fromPlayerId);
            for (const cand of queued) {
              await pc.addIceCandidate(new RTCIceCandidate(cand)).catch(() => {});
            }
          }
          if (signal.sdp.type === 'offer') {
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            socket.emit('voice:signal', {
              toPlayerId: fromPlayerId,
              signal: { type: 'sdp', sdp: answer },
            });
          }
        } else if (signal.type === 'candidate' && signal.candidate) {
          if (!pc.remoteDescription) {
            const list = pendingCandidatesRef.current.get(fromPlayerId) ?? [];
            list.push(signal.candidate);
            pendingCandidatesRef.current.set(fromPlayerId, list);
          } else {
            await pc.addIceCandidate(new RTCIceCandidate(signal.candidate));
          }
        }
      } catch {
        // ignore signaling race
      }
    };

    socket.on('voice:peer_left', onPeerLeft);
    socket.on('voice:signal', onSignal);

    return () => {
      socket.off('voice:peer_left', onPeerLeft);
      socket.off('voice:signal', onSignal);
    };
  }, [playerId]);

  useEffect(() => {
    return () => {
      joinedRef.current = false;
      cleanupAll();
    };
  }, []);

  const handleJoin = async () => {
    setVoiceError(null);
    setAudioBlocked(false);
    if (!navigator.mediaDevices?.getUserMedia) {
      setVoiceError('Mikrofon için HTTPS veya localhost bağlantısı gerekli.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      localStreamRef.current = stream;
      joinedRef.current = true;
      setJoined(true);
      setMuted(false);

      const res = await emitAck('voice:join');
      if (!res.ok) {
        joinedRef.current = false;
        setJoined(false);
        cleanupAll();
        setVoiceError(res.error ?? 'Sesli odaya katılınamadı.');
        return;
      }

      for (const peerId of res.peerIds ?? []) {
        if (peerId !== playerId) {
          createPeerConnection(peerId, true);
        }
      }
    } catch {
      joinedRef.current = false;
      setJoined(false);
      setVoiceError('Mikrofon izni verilmedi.');
    }
  };

  const handleLeave = async () => {
    joinedRef.current = false;
    setJoined(false);
    setAudioBlocked(false);
    setVoiceError(null);
    cleanupAll();
    await emitAck('voice:leave');
  };

  const handleUnlockAudio = async () => {
    const plays = Array.from(audioElementsRef.current.values()).map((a) => a.play());
    try {
      await Promise.all(plays);
      setAudioBlocked(false);
    } catch {
      setAudioBlocked(true);
    }
  };

  const toggleMute = () => {
    if (!localStreamRef.current) return;
    const nextMuted = !muted;
    localStreamRef.current.getAudioTracks().forEach((t) => {
      t.enabled = !nextMuted;
    });
    setMuted(nextMuted);
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <div ref={audioContainerRef} className="sr-only" />
      {!joined ? (
        <button
          type="button"
          onClick={handleJoin}
          title={voiceError ?? 'Sesli odaya katıl'}
          className="flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#32473F] bg-[#1A2823] px-2.5 py-1 text-xs font-semibold text-[#F2EAD9] transition hover:border-[#C6973F]"
        >
          <Volume2 className="h-3.5 w-3.5 text-[#C6973F]" />
          Sesli Oda ({voiceParticipantIds.length})
        </button>
      ) : (
        <>
          <button
            type="button"
            onClick={toggleMute}
            title={muted ? 'Mikrofonu aç' : 'Mikrofonu kapat'}
            className={`flex cursor-pointer items-center gap-1 rounded-[2px] border px-2.5 py-1 text-xs font-bold transition ${
              muted
                ? 'border-[#B03A3A] bg-[#3E1818] text-rose-200'
                : 'border-[#2E8B57] bg-[#183325] text-emerald-200'
            }`}
          >
            {muted ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
            {muted ? 'Sessiz' : `Canlı (${voiceParticipantIds.length})`}
          </button>
          {audioBlocked && (
            <button
              type="button"
              onClick={handleUnlockAudio}
              className="cursor-pointer rounded-[2px] border border-amber-400/70 bg-amber-950/70 px-2 py-1 text-xs font-bold text-amber-200 hover:bg-amber-900/70"
            >
              Sesi Aç
            </button>
          )}
          <button
            type="button"
            onClick={handleLeave}
            title="Sesli odadan ayrıl"
            className="flex cursor-pointer items-center rounded-[2px] border border-[#32473F] bg-[#1A2823] p-1 text-rose-300 hover:border-[#B03A3A]"
          >
            <PhoneOff className="h-3.5 w-3.5" />
          </button>
        </>
      )}
      {voiceError && (
        <span className="rounded-[2px] border border-rose-500/40 bg-rose-950/60 px-2 py-0.5 text-[11px] font-medium text-rose-200">
          {voiceError}
        </span>
      )}
    </div>
  );
};
