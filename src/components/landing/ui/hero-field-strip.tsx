"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { HeroFieldExample, HeroFieldStory } from "@/content/types";
import {
  STRIP_FIELD_SHOWN,
  STRIP_ROWS_SHOWN,
  STRIP_SPOT_SHOWN,
  fieldAt,
  opacityAt,
  rowsAt,
  spotAt,
  stripViewAt,
} from "./hero-field-track";

interface HeroFieldStripProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  posterUrl: string;
  field: HeroFieldExample;
  story: HeroFieldStory;
}

/** Sharper than this is wasted: the video itself is only 720 pixels tall. */
const MAX_PIXEL_RATIO = 2;

/**
 * Small screens crop both plots out of the background video, so this strip shows them up close.
 * It redraws part of the video that is already playing: no second download, and always in step.
 */
export function HeroFieldStrip({ videoRef, posterUrl, field, story }: HeroFieldStripProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rowsTextRef = useRef<HTMLParagraphElement>(null);
  const fieldTextRef = useRef<HTMLParagraphElement>(null);
  const hasSpot = Boolean(story.fieldSpot);
  const sample = `(${field.sampleLabel.toLowerCase()})`;

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!video || !canvas || !context) return;
    let frame = 0;
    // Stands in until the video has a frame, and for phones that block autoplay.
    let poster: HTMLImageElement | null = null;

    const draw = () => {
      const time = video.currentTime;
      const rowsOpacity = opacityAt(time, STRIP_ROWS_SHOWN);
      const fieldOpacity = opacityAt(time, STRIP_FIELD_SHOWN);
      if (rowsTextRef.current) rowsTextRef.current.style.opacity = String(rowsOpacity);
      if (fieldTextRef.current) fieldTextRef.current.style.opacity = String(fieldOpacity);

      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (width === 0 || height === 0) return;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;

      const view = stripViewAt(time, width / height);
      const hasFrame = video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA;
      if (hasFrame) {
        context.drawImage(video, view.x, view.y, view.width, view.height, 0, 0, width, height);
      } else {
        if (!poster) {
          poster = new Image();
          poster.src = posterUrl;
        }
        if (!poster.complete || poster.naturalWidth === 0) return;
        const scale = poster.naturalWidth / 1280;
        context.drawImage(
          poster,
          view.x * scale,
          view.y * scale,
          view.width * scale,
          view.height * scale,
          0,
          0,
          width,
          height
        );
      }

      const scale = width / view.width;
      const outline = (points: number[], opacity: number) => {
        if (opacity === 0) return;
        context.globalAlpha = opacity;
        context.beginPath();
        for (let i = 0; i < points.length; i += 2) {
          context.lineTo((points[i]! - view.x) * scale, (points[i + 1]! - view.y) * scale);
        }
        context.closePath();
        context.fillStyle = "rgba(255,255,255,0.1)";
        context.fill();
        context.strokeStyle = "#fff";
        context.lineWidth = 1.75 * ratio;
        context.lineJoin = "round";
        context.stroke();
      };
      const fieldPoints = fieldAt(time);
      outline(rowsAt(time), rowsOpacity);
      outline(fieldPoints.slice(0, 10), fieldOpacity);
      if (hasSpot) {
        const [x, y] = spotAt(fieldPoints);
        context.globalAlpha = fieldOpacity * opacityAt(time, STRIP_SPOT_SHOWN);
        context.beginPath();
        context.arc((x - view.x) * scale, (y - view.y) * scale, 4.5 * ratio, 0, Math.PI * 2);
        context.fillStyle = "#fff";
        context.fill();
        context.strokeStyle = "rgba(12,20,14,0.75)";
        context.lineWidth = 1.5 * ratio;
        context.stroke();
      }
      context.globalAlpha = 1;
    };
    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => cancelAnimationFrame(frame);

    // Only run while the strip is on screen. On large screens it is hidden, so it never runs.
    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (entry?.isIntersecting) loop();
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [videoRef, posterUrl, hasSpot]);

  return (
    <div className="font-grotesk relative mb-3 h-[200px] overflow-hidden rounded-[16px] bg-[#2c3a22] text-[12px] leading-[1.35] font-semibold text-white shadow-[0_14px_30px_rgba(0,0,0,0.35)] min-[390px]:text-[13px] lg:hidden">
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 h-[84px] bg-[linear-gradient(to_top,rgba(12,20,14,0.88)_35%,rgba(12,20,14,0))]" />
      <p ref={rowsTextRef} className="absolute inset-x-3 bottom-2.5">
        <span className="block font-bold">
          {field.plots.rows} {sample}
        </span>
        {story.rowsFigure}
      </p>
      <p ref={fieldTextRef} className="absolute inset-x-3 bottom-2.5" style={{ opacity: 0 }}>
        <span className="block font-bold">
          {field.plots.field} {sample}
        </span>
        {story.fieldFigure}
      </p>
    </div>
  );
}
