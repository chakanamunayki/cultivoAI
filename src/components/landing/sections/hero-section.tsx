"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { HeroFieldChat } from "@/components/landing/ui/hero-field-chat";
import { HeroFieldOverlay } from "@/components/landing/ui/hero-field-overlay";
import { HeroFieldStrip } from "@/components/landing/ui/hero-field-strip";
import { hasLooped } from "@/components/landing/ui/hero-field-track";
import { useLocale } from "@/hooks/use-locale";

interface HeroSectionProps {
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
  onTertiaryCta: () => void;
}

const HERO_VIDEO_URL = "/landing/hero-bg-v3-10s.mp4";
const HERO_VIDEO_POSTER_URL = "/landing/hero-bg-v3-10s.jpg";
/** Still shown to visitors who ask for less motion: the planted rows and their figure show here. */
const REDUCED_MOTION_SECOND = 2.5;

export function HeroSection({ onPrimaryCta, onSecondaryCta, onTertiaryCta }: HeroSectionProps) {
  const { content } = useLocale();
  const { hero } = content;
  const videoRef = useRef<HTMLVideoElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [loops, setLoops] = useState(0);
  const story = hero.field?.stories[loops % hero.field.stories.length];

  // Each pass of the video tells the next field story. Paused video stays on the first.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let previous = video.currentTime;
    const onTimeUpdate = () => {
      if (hasLooped(previous, video.currentTime)) setLoops((count) => count + 1);
      previous = video.currentTime;
    };
    video.addEventListener("timeupdate", onTimeUpdate);
    return () => video.removeEventListener("timeupdate", onTimeUpdate);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.pause();
    video.currentTime = REDUCED_MOTION_SECOND;
  }, []);

  // The floating WhatsApp + chat buttons would sit on top of the hero on small screens, so
  // they stay hidden (see ChatLauncher) while the hero's own buttons are in view.
  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) document.body.dataset.heroCta = "true";
      else delete document.body.dataset.heroCta;
    });
    observer.observe(cta);
    return () => {
      observer.disconnect();
      delete document.body.dataset.heroCta;
    };
  }, []);

  return (
    <section
      id="hero"
      data-custom-cursor-region
      className="relative z-10 isolate min-h-[620px] bg-[#212121] text-white md:min-h-[max(760px,min(100svh,940px))]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-br-[15vw]">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_VIDEO_POSTER_URL}
          className="h-full w-full object-cover object-top"
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(20,28,22,0.45),rgba(20,28,22,0.8))] lg:bg-[linear-gradient(to_right,rgba(20,28,22,0.86)_0%,rgba(20,28,22,0.7)_42%,rgba(20,28,22,0.08)_72%)]" />
        {hero.field && story && (
          <HeroFieldOverlay videoRef={videoRef} field={hero.field} story={story} />
        )}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[620px] w-full max-w-[1600px] flex-col justify-end gap-10 px-6 pt-28 pb-14 md:min-h-[max(760px,min(100svh,940px))] md:px-10 md:pb-24 lg:flex-row lg:items-end lg:justify-between lg:px-16">
        <div className="max-w-[760px] lg:w-[56%]">
          <h1 className="text-[clamp(2.4rem,4.9vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.035em] text-balance">
            {hero.line1}
          </h1>

          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-white/90 md:mt-6 md:text-lg">
            {hero.subheadline}
          </p>

          <div ref={ctaRef} className="mt-7 flex flex-wrap items-center gap-3 md:mt-9">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="inline-flex items-center gap-2 rounded-[12px] bg-[#00BCD4] px-5 py-3 text-base font-bold text-[#111111] transition-colors hover:bg-[#26cbe0]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {hero.cta}
            </button>

            <button
              type="button"
              onClick={onSecondaryCta}
              className="inline-flex items-center rounded-[12px] border border-white/40 bg-black/25 px-5 py-3 text-base font-bold text-white transition-colors hover:bg-black/45"
            >
              {hero.secondaryCta}
            </button>

            <button
              type="button"
              onClick={onTertiaryCta}
              className="hidden items-center gap-2 px-2 py-2 text-base font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white md:inline-flex"
            >
              {hero.tertiaryCta}
              <ArrowDownRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        {hero.field && story && (
          <div className="w-full max-w-[340px] shrink-0 lg:w-[320px]">
            <HeroFieldStrip
              videoRef={videoRef}
              posterUrl={HERO_VIDEO_POSTER_URL}
              field={hero.field}
              story={story}
            />
            <HeroFieldChat field={hero.field} story={story} />
          </div>
        )}
      </div>
    </section>
  );
}
