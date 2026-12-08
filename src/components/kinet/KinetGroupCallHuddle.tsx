'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Maximize2,
  Mic,
  MicOff,
  MonitorUp,
  Phone,
  PhoneOff,
  Video,
  VideoOff,
  X,
} from 'lucide-react';

interface CallMember {
  id: string;
  name: string;
  avatarUrl: string | null;
}

interface KinetGroupCallHuddleProps {
  groupName: string;
  currentUserName: string;
  currentUserAvatar: string | null;
  members: CallMember[];
  accentHex: string;
}

type HuddleState = 'lobby' | 'prejoin' | 'active_pill' | 'active_expanded';

/**
 * 3-State Morphing Voice & Video Call Huddle (@seanaiux/2130069088957522402)
 * adapted to Kinet's pure-white #FFFFFF + #FF4D1C visual language with real
 * browser getUserMedia (mic + camera) and getDisplayMedia (screen share).
 */
export function KinetGroupCallHuddle({
  groupName,
  currentUserName,
  currentUserAvatar,
  members,
  accentHex,
}: KinetGroupCallHuddleProps) {
  const prefersReduced = useReducedMotion();
  const [state, setState] = useState<HuddleState>('lobby');
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [screenOn, setScreenOn] = useState(false);
  const [mediaNotice, setMediaNotice] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);

  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const miniVideoRef = useRef<HTMLVideoElement | null>(null);

  const stopAllTracks = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCamOn(false);
    setScreenOn(false);
  };

  useEffect(() => {
    return () => {
      stopAllTracks();
    };
  }, []);

  useEffect(() => {
    if (state !== 'active_pill' && state !== 'active_expanded') return;
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(id);
  }, [state]);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
    if (miniVideoRef.current && streamRef.current) {
      miniVideoRef.current.srcObject = streamRef.current;
    }
  }, [state, camOn, screenOn]);

  const requestMedia = async (wantVideo: boolean) => {
    setMediaNotice(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMediaNotice('Tu navegador no soporta audio/video en directo.');
      return false;
    }
    try {
      stopAllTracks();
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: wantVideo,
      });
      streamRef.current = stream;
      setMicOn(true);
      setCamOn(wantVideo);
      if (videoRef.current) videoRef.current.srcObject = stream;
      if (miniVideoRef.current) miniVideoRef.current.srcObject = stream;
      return true;
    } catch {
      setMediaNotice(
        wantVideo
          ? 'Permiso de cámara/micrófono no concedido. Puedes seguir en modo sala.'
          : 'Permiso de micrófono no concedido. Actívalo en el navegador para hablar.'
      );
      return false;
    }
  };

  const toggleMic = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach((t) => {
        t.enabled = !micOn;
      });
    }
    setMicOn((m) => !m);
  };

  const toggleCam = async () => {
    if (camOn) {
      if (streamRef.current) {
        streamRef.current.getVideoTracks().forEach((t) => t.stop());
      }
      setCamOn(false);
      setScreenOn(false);
      return;
    }
    await requestMedia(true);
  };

  const toggleScreenShare = async () => {
    if (screenOn) {
      stopAllTracks();
      return;
    }
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getDisplayMedia) {
      setMediaNotice('Compartir pantalla no está disponible en este navegador.');
      return;
    }
    try {
      stopAllTracks();
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      streamRef.current = stream;
      setScreenOn(true);
      setCamOn(true);
      if (videoRef.current) videoRef.current.srcObject = stream;
      if (miniVideoRef.current) miniVideoRef.current.srcObject = stream;
    } catch {
      setMediaNotice('Compartir pantalla cancelado.');
    }
  };

  const handleJoinCall = async () => {
    setElapsed(0);
    if (!streamRef.current) {
      await requestMedia(camOn);
    }
    setState('active_pill');
  };

  const handleLeaveCall = () => {
    stopAllTracks();
    setElapsed(0);
    setMediaNotice(null);
    setState('lobby');
  };

  const formattedTime = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(
    elapsed % 60
  ).padStart(2, '0')}`;

  const displayMembers = [
    { id: 'me', name: currentUserName.split(' ')[0] || 'Tú', avatarUrl: currentUserAvatar },
    ...members.slice(0, 4),
  ];

  return (
    <>
      {/* 1. Collapsed Lobby Pill in Group Header */}
      {state === 'lobby' && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setCamOn(false);
              setState('prejoin');
            }}
            className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11px] font-medium text-[#18181B] transition-colors cursor-pointer"
          >
            <Phone size={11} style={{ color: accentHex }} />
            <span>Llamada</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setCamOn(true);
              setState('prejoin');
              void requestMedia(true);
            }}
            className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11px] font-medium text-[#18181B] transition-colors cursor-pointer"
          >
            <Video size={12} style={{ color: accentHex }} />
            <span>Video</span>
          </button>
        </div>
      )}

      {/* 2. Expanded Pre-Join / Active Room Card (@seanaiux) */}
      <AnimatePresence>
        {(state === 'prejoin' || state === 'active_expanded') && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Sala de llamada de ${groupName}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setState(state === 'active_expanded' ? 'active_pill' : 'lobby')}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[440px] rounded-[24px] bg-white border border-[#EAECEF] shadow-[0_24px_64px_rgba(15,23,42,0.16)] p-4 space-y-4"
            >
              {/* Top Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    style={{ backgroundColor: `${accentHex}1A`, color: accentHex }}
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  >
                    <Video size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#18181B] truncate">
                      Sala #{groupName}
                    </p>
                    <p className="font-mono text-[10px] text-[#71717A]">
                      {state === 'active_expanded'
                        ? `En llamada · ${formattedTime}`
                        : `${displayMembers.length} en sala`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Minimizar o cerrar sala"
                  onClick={() => setState(state === 'active_expanded' ? 'active_pill' : 'lobby')}
                  className="w-8 h-8 rounded-full bg-[#F4F4F5] text-[#52525B] hover:text-[#18181B] flex items-center justify-center cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* 16:9 Live Camera / Preview Stage */}
              <div className="relative aspect-video rounded-[18px] bg-[#F5F5F7] border border-[#EAECEF] overflow-hidden flex flex-col items-center justify-center">
                {camOn ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-[#71717A]">
                    <span className="w-12 h-12 rounded-2xl bg-white border border-[#EAECEF] flex items-center justify-center">
                      <VideoOff size={20} />
                    </span>
                    <span className="text-xs font-medium text-[#52525B]">Cámara apagada</span>
                  </div>
                )}

                <span className="absolute left-3 bottom-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#EAECEF] text-[10.5px] font-medium text-[#18181B] inline-flex items-center gap-1.5">
                  {micOn ? (
                    <Mic size={11} style={{ color: accentHex }} />
                  ) : (
                    <MicOff size={11} className="text-[#9CA3AF]" />
                  )}
                  <span>Tú · {micOn ? 'Mic activo' : 'Silenciado'}</span>
                </span>
              </div>

              {mediaNotice && (
                <p className="text-[11px] text-[#71717A] bg-[#FAFAFB] px-3 py-2 rounded-xl border border-[#EAECEF]">
                  {mediaNotice}
                </p>
              )}

              {/* Horizontal Participant Strip */}
              <div className="flex items-center gap-3 overflow-x-auto py-1">
                {displayMembers.map((m, idx) => (
                  <div key={m.id} className="flex flex-col items-center gap-1 shrink-0">
                    <span
                      style={
                        idx === 0 && micOn
                          ? { boxShadow: `0 0 0 2px #FFFFFF, 0 0 0 4px ${accentHex}` }
                          : undefined
                      }
                      className="w-10 h-10 rounded-full overflow-hidden bg-[#F4F4F5] border border-[#EAECEF] flex items-center justify-center text-xs font-semibold text-[#18181B]"
                    >
                      {m.avatarUrl ? (
                        <img src={m.avatarUrl} alt={m.name} className="w-full h-full object-cover" />
                      ) : (
                        m.name.slice(0, 2).toUpperCase()
                      )}
                    </span>
                    <span className="text-[10.5px] text-[#52525B] max-w-[52px] truncate">
                      {m.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Controls */}
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={micOn ? 'Silenciar micrófono' : 'Activar micrófono'}
                    onClick={toggleMic}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      micOn
                        ? 'bg-[#F4F4F5] text-[#18181B] hover:bg-[#EAECEF]'
                        : 'bg-[#18181B] text-white'
                    }`}
                  >
                    {micOn ? <Mic size={16} /> : <MicOff size={16} />}
                  </button>
                  <button
                    type="button"
                    aria-label={camOn ? 'Apagar cámara' : 'Encender cámara'}
                    onClick={toggleCam}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      camOn
                        ? 'bg-[#18181B] text-white'
                        : 'bg-[#F4F4F5] text-[#18181B] hover:bg-[#EAECEF]'
                    }`}
                  >
                    {camOn ? <Video size={16} /> : <VideoOff size={16} />}
                  </button>
                  <button
                    type="button"
                    aria-label="Compartir pantalla"
                    onClick={toggleScreenShare}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      screenOn
                        ? 'bg-[#18181B] text-white'
                        : 'bg-[#F4F4F5] text-[#18181B] hover:bg-[#EAECEF]'
                    }`}
                  >
                    <MonitorUp size={16} />
                  </button>
                </div>

                {state === 'prejoin' ? (
                  <button
                    type="button"
                    onClick={handleJoinCall}
                    style={{ backgroundColor: accentHex }}
                    className="kinet-tactile-btn min-h-[40px] px-5 rounded-full text-white text-xs font-medium cursor-pointer"
                  >
                    Unirse a llamada
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleLeaveCall}
                    className="min-h-[40px] px-4 rounded-full bg-red-600 text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-red-700 cursor-pointer"
                  >
                    <PhoneOff size={14} />
                    <span>Colgar</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Active Docked Floating Call Pill (@seanaiux) */}
      <AnimatePresence>
        {state === 'active_pill' && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="fixed bottom-5 right-5 z-50 p-2 pr-2.5 rounded-full bg-white border border-[#EAECEF] shadow-[0_16px_44px_rgba(15,23,42,0.14)] flex items-center gap-2.5"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden bg-[#F4F4F5] border border-[#EAECEF] flex items-center justify-center shrink-0">
              {camOn ? (
                <video
                  ref={miniVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
              ) : currentUserAvatar ? (
                <img src={currentUserAvatar} alt={currentUserName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-[11px] font-semibold text-[#18181B]">
                  {currentUserName.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            <div className="min-w-0 pr-1">
              <span className="block text-xs font-semibold text-[#18181B] truncate max-w-[120px]">
                #{groupName}
              </span>
              <span className="block font-mono text-[10px] text-[#71717A] tabular-nums">
                {formattedTime} · {micOn ? 'Hablando' : 'Silenciado'}
              </span>
            </div>

            <button
              type="button"
              aria-label={micOn ? 'Silenciar' : 'Activar micrófono'}
              onClick={toggleMic}
              className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                micOn ? 'bg-[#F4F4F5] text-[#18181B]' : 'bg-[#18181B] text-white'
              }`}
            >
              {micOn ? <Mic size={13} /> : <MicOff size={13} />}
            </button>

            <button
              type="button"
              aria-label="Expandir llamada"
              onClick={() => setState('active_expanded')}
              className="w-8 h-8 rounded-full bg-[#F4F4F5] text-[#18181B] hover:bg-[#EAECEF] flex items-center justify-center cursor-pointer"
            >
              <Maximize2 size={13} />
            </button>

            <button
              type="button"
              aria-label="Colgar llamada"
              onClick={handleLeaveCall}
              className="w-8 h-8 rounded-full bg-red-600 text-white hover:bg-red-700 flex items-center justify-center cursor-pointer"
            >
              <PhoneOff size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
