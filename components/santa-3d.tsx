'use client';

import React, { useState, useEffect } from 'react';

/**
 * Componente Santa Claus 3D Navideño
 *
 * Se posa en la misma esquina del contenedor HeroMenu que la mariposa 3D
 * durante la temporada navideña (hasta el 6 de enero inclusive).
 *
 * Animación:
 * 1. Entra descendiendo en 3D desde lo alto y se posa sobre la esquina del menú.
 * 2. Al posarse, mantiene un balanceo suave y alegre.
 * 3. Al hacer click / tocarlo, da un salto festivo y saluda con "¡Jo, jo, jo!".
 */
export function Santa3D() {
  const [landed, setLanded] = useState(false);
  const [cheering, setCheering] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLanded(true);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const handleInteract = () => {
    window.dispatchEvent(new CustomEvent('santa-cheer'));
    if (landed && !cheering) {
      setCheering(true);
      setTimeout(() => {
        setCheering(false);
      }, 2200);
    }
  };

  return (
    <>
      <style jsx global>{`
        .santa-stage {
          perspective: 1200px;
          transform-style: preserve-3d;
          pointer-events: auto;
          cursor: pointer;
        }

        @keyframes santa-entry-3d {
          0% {
            transform: translate3d(-160px, -240px, 140px) scale(0.45) rotateZ(-22deg);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          55% {
            transform: translate3d(24px, -45px, 50px) scale(1.06) rotateZ(8deg);
          }
          80% {
            transform: translate3d(-6px, 6px, 10px) scale(0.97) rotateZ(-3deg);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1) rotateZ(0deg);
            opacity: 1;
          }
        }

        @keyframes santa-idle-bob {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotateZ(-2deg);
          }
          50% {
            transform: translate3d(0, -4px, 8px) rotateZ(2deg);
          }
        }

        @keyframes santa-cheer-jump {
          0% {
            transform: translate3d(0, 0, 0) scale(1) rotateY(0deg);
          }
          25% {
            transform: translate3d(0, -28px, 40px) scale(1.12) rotateY(-18deg) rotateZ(-6deg);
          }
          50% {
            transform: translate3d(0, -10px, 20px) scale(1.05) rotateY(18deg) rotateZ(6deg);
          }
          75% {
            transform: translate3d(0, -20px, 30px) scale(1.08) rotateY(-10deg) rotateZ(-4deg);
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1) rotateY(0deg);
          }
        }

        @keyframes santa-bubble-pop {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.8);
          }
          15%, 80% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-6px) scale(0.9);
          }
        }

        .animate-santa-entry {
          animation: santa-entry-3d 2.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .animate-santa-idle {
          animation: santa-idle-bob 3.2s ease-in-out infinite;
        }

        .animate-santa-cheer {
          animation: santa-cheer-jump 1.4s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .animate-santa-bubble {
          animation: santa-bubble-pop 2.2s ease-out forwards;
        }

        .santa-shadow {
          filter: blur(5px);
          transition: all 0.4s ease;
        }
      `}</style>

      {/* Anclado en la esquina superior derecha del contenedor HeroMenu */}
      <div
        className="absolute -top-14 -right-4 sm:-top-16 sm:-right-6 z-30 select-none"
        onClick={handleInteract}
        title="¡Jo, jo, jo! Tócame 🎅"
        aria-label="Santa Claus navideño animado en 3D"
      >
        {cheering && (
          <div className="animate-santa-bubble absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-red-600 text-white text-[10px] sm:text-xs font-extrabold px-2.5 py-1 rounded-full shadow-lg border border-white/60 pointer-events-none">
            ¡Jo, jo, jo! 🎄
          </div>
        )}

        <div
          className={`santa-stage relative w-20 h-28 sm:w-24 sm:h-32 flex items-end justify-center ${
            !landed
              ? 'animate-santa-entry'
              : cheering
              ? 'animate-santa-cheer'
              : 'animate-santa-idle'
          }`}
        >
          {/* Sombra sobre la esquina del contenedor */}
          <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 pointer-events-none">
            <div className="santa-shadow w-12 h-3 sm:w-14 sm:h-3.5 bg-slate-900/45 dark:bg-black/75 rounded-full" />
          </div>

          <img
            src="/santa-3d.webp"
            alt="Santa Claus 3D"
            className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)] pointer-events-none"
            draggable={false}
          />
        </div>
      </div>
    </>
  );
}
