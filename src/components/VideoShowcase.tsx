"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Carga el video solo al acercarse al viewport y lo pausa al salir.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.dataset.src && !video.src) video.src = video.dataset.src;
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full bg-[var(--color-black-soft)] px-6 sm:px-10 lg:px-16 xl:px-24 pb-24 lg:pb-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <p className="text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-[var(--color-pink-pastel)]">
            Heels Dance · Cuántica Studio
          </p>
          <h2 className="disciplines-title mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[0.01em] text-white leading-[0.95] uppercase">
            Expande tus posibilidades.
            <span className="block italic font-normal normal-case text-[var(--color-pink-pastel)] tracking-[-0.01em] mt-2">
              Da el salto.
            </span>
          </h2>
          <p className="mt-7 text-base sm:text-lg leading-relaxed font-light text-white/85 max-w-md">
            En Cuántica no solo vienes a bailar, vienes a vivir una experiencia
            que transforma.
          </p>
          <Link
            href="/disciplinas/heels-dance"
            className="hero-cta mt-9 inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Conoce Heels Dance
            <FaArrowRight aria-hidden className="text-sm" />
          </Link>
        </div>

        <video
          ref={videoRef}
          className="w-full aspect-[698/398] rounded-2xl object-cover bg-black shadow-[0_30px_80px_-30px_rgba(238,33,127,0.45)]"
          data-src="/heels-showcase.mp4"
          poster="/heels-showcase-poster.webp"
          aria-label="Coreografía de Heels Dance de Cuántica Studio"
          loop
          muted
          playsInline
          preload="none"
        />
      </div>
    </section>
  );
}
