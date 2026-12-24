"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Volume2, VolumeX } from "lucide-react";

interface AvatarStageProps {
  hasVideo: boolean;
  hasPoster: boolean;
  videoSrc: string;
  posterSrc: string;
}

const WAVE_HEIGHTS = [0.45, 0.9, 0.65, 1, 0.55];

export function AvatarStage({
  hasVideo,
  hasPoster,
  videoSrc,
  posterSrc,
}: AvatarStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 24,
  });

  const showVideo = hasVideo && !videoFailed;
  const showPoster = !showVideo && hasPoster && !posterFailed;

  // Keep DOM muted state strictly synchronized with React state so re-renders never re-mute playback
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = !isSpeaking;
    if (isSpeaking) {
      videoEl.volume = 1;
    }
  }, [isSpeaking]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleToggleIntro = async () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (isSpeaking) {
      videoEl.muted = true;
      videoEl.loop = true;
      setIsSpeaking(false);
      return;
    }

    try {
      videoEl.loop = false;
      videoEl.muted = false;
      videoEl.volume = 1;
      videoEl.currentTime = 0;
      setIsSpeaking(true);
      await videoEl.play();
    } catch {
      videoEl.muted = true;
      videoEl.loop = true;
      setIsSpeaking(false);
    }
  };

  const handleVideoEnded = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.loop = true;
    setIsSpeaking(false);
    videoEl.play().catch(() => {});
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Ambient Terracotta Backlighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -m-6 rounded-full bg-[radial-gradient(circle_at_50%_46%,rgba(242,180,149,0.3)_0%,rgba(226,99,54,0.14)_44%,transparent_74%)] blur-2xl"
      />

      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 900 }}
        className={`relative w-full flex items-center justify-center ${
          showVideo
            ? "max-w-[380px] sm:max-w-[430px] lg:max-w-[450px] aspect-square"
            : "max-w-[380px] sm:max-w-[420px] aspect-[4/5]"
        }`}
      >
        {showVideo ? (
          <div
            onClick={handleToggleIntro}
            className="group relative w-full h-full rounded-[28px] border border-[#FBF9F5]/20 bg-[#2C150B]/70 p-1.5 backdrop-blur-xs shadow-[0_32px_90px_-18px_rgba(22,8,3,0.72)] cursor-pointer select-none transition-transform duration-300 hover:border-[#F2B495]/40"
          >
            <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#1D0D07]">
              <video
                ref={videoRef}
                src={videoSrc}
                poster={hasPoster && !posterFailed ? posterSrc : undefined}
                aria-label="Udit Soni introducing himself as an AI Engineer"
                autoPlay
                muted={!isSpeaking}
                loop={!isSpeaking}
                playsInline
                preload="auto"
                onEnded={handleVideoEnded}
                onError={() => setVideoFailed(true)}
                className="w-full h-full object-cover object-center [filter:saturate(1.06)_contrast(1.03)_sepia(0.11)_brightness(0.97)]"
              />

              {/* Warm espresso studio vignette to harmonize with terracotta Hero */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_45%,transparent_48%,rgba(42,19,9,0.42)_82%,rgba(26,11,5,0.78)_100%)]"
              />

              {/* Subtle editorial status pill inside frame */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-[#FBF9F5]/18 bg-[#1A0D07]/65 backdrop-blur-md px-3 py-1">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSpeaking
                      ? "bg-[#E26336] animate-pulse"
                      : "bg-[#F2B495]/85"
                  }`}
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF9F5]/90">
                  {isSpeaking ? "Speaking · 00:10" : "Intro Reel · 00:10"}
                </span>
              </div>
            </div>
          </div>
        ) : showPoster ? (
          <motion.div
            style={{ rotateX, rotateY }}
            animate={{ y: [0, -6, 0] }}
            transition={{
              y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="relative w-full h-full flex items-center justify-center will-change-transform"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(242,180,149,0.22)_0%,transparent_70%)] blur-xl"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={posterSrc}
              alt="Udit Soni — 3D Avatar"
              onError={() => setPosterFailed(true)}
              draggable={false}
              className="w-full h-full object-cover avatar-radial-mask select-none"
            />
          </motion.div>
        ) : (
          /* Stylized Ambient 3D Stage Placeholder when avatar-intro.mp4 isn't added yet */
          <div className="relative w-full h-full flex items-center justify-center avatar-radial-mask bg-[radial-gradient(ellipse_at_50%_45%,rgba(242,180,149,0.18)_0%,rgba(142,82,51,0.34)_48%,rgba(110,56,31,0.15)_85%)]">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-[#FBF9F5]/14 border-dashed"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 58, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-[#F2B495]/20"
            />

            <div className="relative z-10 flex flex-col items-center text-center px-6">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(242,180,149,0.36),rgba(126,67,39,0.65))] border border-[#FBF9F5]/20 shadow-[0_20px_50px_rgba(42,22,13,0.45)] flex items-center justify-center">
                <span className="font-serif italic text-4xl sm:text-5xl text-[#FBF9F5]/95 tracking-tight">
                  US
                </span>
                <motion.span
                  animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -inset-2 rounded-full border border-[#F2B495]/25"
                />
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#FBF9F5]/18 bg-[#2A160D]/35 backdrop-blur-md px-3.5 py-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F2B495]" />
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] text-[#FBF9F5]/85">
                  Drop avatar-intro.mp4 in public/media/
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Glass Intro Audio Pill */}
      <div className={showVideo ? "-mt-5 relative z-20" : "mt-2 sm:-mt-3 relative z-20"}>
        {showVideo ? (
          <button
            type="button"
            onClick={handleToggleIntro}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#FBF9F5]/25 bg-[#1F0F08]/85 hover:bg-[#2E160C] backdrop-blur-md px-5 py-2.5 text-xs font-medium text-[#FBF9F5] shadow-[0_14px_34px_rgba(14,5,2,0.5)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B495]"
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#F2B495]" />
                <span>Mute</span>
                <span
                  className="inline-flex items-end gap-0.5 h-3.5 ml-0.5"
                  aria-hidden="true"
                >
                  {WAVE_HEIGHTS.map((height, idx) => (
                    <motion.span
                      key={idx}
                      animate={{
                        scaleY: [0.35, height, 0.4],
                      }}
                      transition={{
                        duration: 0.75,
                        repeat: Infinity,
                        delay: idx * 0.11,
                        ease: "easeInOut",
                      }}
                      className="w-0.5 h-full origin-bottom rounded-full bg-[#E26336]"
                    />
                  ))}
                </span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#F2B495] transition-transform group-hover:scale-110" />
                <span>Play 10s Intro</span>
              </>
            )}
          </button>
        ) : showPoster ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FBF9F5]/20 bg-[#2A160D]/40 backdrop-blur-md px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF9F5]/85 shadow-[0_10px_24px_rgba(20,10,5,0.22)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E26336]" />
            <span>Interactive 3D Avatar · AI Engineer</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FBF9F5]/18 bg-[#2A160D]/35 backdrop-blur-md px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF9F5]/75">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E26336]" />
            <span>3D Avatar Stage Ready</span>
          </div>
        )}
      </div>
    </div>
  );
}
