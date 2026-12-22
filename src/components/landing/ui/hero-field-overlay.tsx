"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { HeroFieldExample } from "@/content/types";
import { fieldAt } from "./hero-field-track";

interface HeroFieldOverlayProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  field: HeroFieldExample;
}

/** The field is only fully in shot from about here, and fades before the clip loops. */
const FADE_IN_AT = 5.6;
const FADE_OUT_AT = 9.3;
const FADE_SECONDS = 0.6;

const LABEL = {
  fill: "#fff",
  stroke: "rgba(12,20,14,0.75)",
  strokeWidth: 3,
  paintOrder: "stroke",
  strokeLinejoin: "round",
} as const;

/**
 * Outlines one field in the drone video and keeps it pinned to the ground as the
 * camera moves. The SVG crops exactly like the video (cover, centred, top edge),
 * so both must keep the same alignment.
 */
export function HeroFieldOverlay({ videoRef, field }: HeroFieldOverlayProps) {
  const groupRef = useRef<SVGGElement>(null);
  const outlineRef = useRef<SVGPolygonElement>(null);
  const plotRef = useRef<SVGGElement>(null);
  const sensorRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const group = groupRef.current;
    if (!video || !group) return;
    let frame = 0;

    const draw = () => {
      const time = video.currentTime;
      const points = fieldAt(time);
      const fadeIn = (time - FADE_IN_AT) / FADE_SECONDS;
      const fadeOut = (FADE_OUT_AT + FADE_SECONDS - time) / FADE_SECONDS;
      group.style.opacity = String(Math.min(Math.max(Math.min(fadeIn, fadeOut), 0), 1));
      outlineRef.current?.setAttribute("points", points.slice(0, 10).join(" "));
      plotRef.current?.setAttribute("transform", `translate(${points[0]} ${points[1]! - 30})`);
      sensorRef.current?.setAttribute("transform", `translate(${points[10]} ${points[11]})`);
    };
    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => cancelAnimationFrame(frame);

    // Only run while the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (entry?.isIntersecting) loop();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [videoRef]);

  return (
    <svg
      aria-hidden
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMin slice"
      className="font-grotesk absolute inset-0 hidden h-full w-full xl:block"
    >
      <g ref={groupRef} style={{ opacity: 0 }}>
        <polygon
          ref={outlineRef}
          fill="rgba(255,255,255,0.1)"
          stroke="#fff"
          strokeWidth={1.75}
          strokeLinejoin="round"
        />
        <g ref={plotRef}>
          <text {...LABEL} fontSize={14} fontWeight={700}>
            {field.plot} ({field.sampleLabel.toLowerCase()})
          </text>
          <text {...LABEL} y={17} fontSize={12.5}>
            {field.satellite}
          </text>
        </g>
        <g ref={sensorRef}>
          <circle r={4} fill="#fff" stroke="rgba(12,20,14,0.75)" strokeWidth={1.5} />
          <text {...LABEL} x={10} y={4} fontSize={12.5}>
            {field.sensor}
          </text>
        </g>
      </g>
    </svg>
  );
}
