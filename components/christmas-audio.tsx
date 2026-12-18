'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const CLIP_DURATION_MS = 9000; // Cascabeles + dos "¡Ho, ho, ho!" (~9s)
const FADE_OUT_MS = 1400;
const BASE_VOLUME = 0.45;

/**
 * Reproductor ligero de cascabeles y "¡Ho, ho, ho!" exclusivo para la pantalla de inicio
 * durante la temporada navideña. Se detiene automáticamente tras ~9 segundos con
 * desvanecimiento suave y al navegar fuera de la página principal.
 */
export function ChristmasAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stopTimerRef = useRef<number | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const hasAutoPlayedRef = useRef(false);
  const isMutedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);

  const clearTimers = useCallback(() => {
    if (stopTimerRef.current !== null) {
      window.clearTimeout(stopTimerRef.current);
      stopTimerRef.current = null;
    }
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const stopPlayback = useCallback(() => {
    clearTimers();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = BASE_VOLUME;
    }
    setIsPlaying(false);
  }, [clearTimers]);

  const startPlayback = useCallback(async () => {
    if (isMutedRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    clearTimers();
    audio.currentTime = 0;
    audio.volume = BASE_VOLUME;

    try {
      await audio.play();
      setIsPlaying(true);

      // Iniciar fade-out suave antes de detener
      stopTimerRef.current = window.setTimeout(() => {
        const steps = 14;
        const stepMs = FADE_OUT_MS / steps;
        let currentStep = 0;

        fadeIntervalRef.current = window.setInterval(() => {
          currentStep += 1;
          if (!audioRef.current) return;
          const nextVol = Math.max(0, BASE_VOLUME * (1 - currentStep / steps));
          audioRef.current.volume = nextVol;

          if (currentStep >= steps) {
            stopPlayback();
          }
        }, stepMs);
      }, CLIP_DURATION_MS - FADE_OUT_MS);
    } catch {
      // El navegador bloqueó el autoplay hasta que haya interacción del usuario
      setIsPlaying(false);
    }
  }, [clearTimers, stopPlayback]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = BASE_VOLUME;

    const handleEnded = () => stopPlayback();
    audio.addEventListener('ended', handleEnded);

    // Intentar reproducir al entrar (si el navegador lo permite)
    startPlayback().then(() => {
      if (audioRef.current && !audioRef.current.paused) {
        hasAutoPlayedRef.current = true;
      }
    });

    // Si fue bloqueado por política de autoplay, iniciar al primer toque/clic
    const handleFirstInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-christmas-audio-toggle]')) return;
      if (hasAutoPlayedRef.current) return;
      hasAutoPlayedRef.current = true;
      startPlayback();
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    // Reproducir también cuando el usuario toque a Santa 3D
    const handleSantaCheer = () => {
      hasAutoPlayedRef.current = true;
      isMutedRef.current = false;
      startPlayback();
    };
    window.addEventListener('santa-cheer', handleSantaCheer);

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('santa-cheer', handleSantaCheer);
      audio.removeEventListener('ended', handleEnded);
      stopPlayback();
    };
  }, [startPlayback, stopPlayback]);

  const toggleButton = () => {
    hasAutoPlayedRef.current = true;
    if (isPlaying) {
      isMutedRef.current = true;
      stopPlayback();
    } else {
      isMutedRef.current = false;
      startPlayback();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/christmas-sleigh-santa-claus.mp3"
        preload="auto"
        playsInline
        className="hidden"
      />
      <button
        type="button"
        data-christmas-audio-toggle="true"
        onClick={toggleButton}
        title={isPlaying ? 'Silenciar sonido navideño' : 'Escuchar cascabeles de Santa'}
        aria-label={isPlaying ? 'Silenciar sonido navideño' : 'Escuchar cascabeles de Santa'}
        className="fixed bottom-4 left-4 z-40 flex items-center gap-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-lg border border-slate-200/80 dark:border-slate-700/80 hover:scale-105 active:scale-95 transition-all"
      >
        <span aria-hidden="true">🎅</span>
        {isPlaying ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400 animate-pulse" />
            <span className="hidden sm:inline">Silenciar</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span className="hidden sm:inline">Cascabeles</span>
          </>
        )}
      </button>
    </>
  );
}
