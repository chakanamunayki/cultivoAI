"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { HeroFieldExample, HeroFieldStory } from "@/content/types";
import { fieldAt, spotAt, visibleRightEdge } from "./hero-field-track";

interface HeroFieldOverlayProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  field: HeroFieldExample;
  story: HeroFieldStory;
}

/** The field is only fully in shot from about here, and fades before the clip loops. */
const FADE_IN_AT = 5.6;
const FADE_OUT_AT = 9.3;
const FADE_SECONDS = 0.6;
/** Gap kept between a label and the right edge of the screen, and between a dot and its text. */
const EDGE_GAP = 16;
const DOT_GAP = 10;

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
export function HeroFieldOverlay({ videoRef, field, story }: HeroFieldOverlayProps) {
  const groupRef = useRef<SVGGElement>(null);
  const outlineRef = useRef<SVGPolygonElement>(null);
  const plotRef = useRef<SVGGElement>(null);
  const spotRef = useRef<SVGGElement>(null);
  const spotTextRef = useRef<SVGTextElement>(null);
  const spotPlace = story.spot?.at;
  const lineCount = story.plotLines.length;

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
      const opacity = Math.min(Math.max(Math.min(fadeIn, fadeOut), 0), 1);
      group.style.opacity = String(opacity);
      const { width, height } = group.ownerSVGElement!.getBoundingClientRect();
      if (opacity === 0 || width === 0) return;
      const rightEdge = visibleRightEdge(width, height) - EDGE_GAP;
      outlineRef.current?.setAttribute("points", points.slice(0, 10).join(" "));
      const plot = plotRef.current;
      if (plot) {
        const x = Math.min(points[0]!, rightEdge - plot.getBBox().width);
        plot.setAttribute("transform", `translate(${x} ${points[1]! - 13 - lineCount * 17})`);
      }
      if (spotPlace) {
        const [x, y] = spotAt(points, spotPlace);
        spotRef.current?.setAttribute("transform", `translate(${x} ${y})`);
        // The field starts furthest right, so choosing the side from there keeps it from flipping.
        const text = spotTextRef.current;
        if (text) {
          const [startX] = spotAt(fieldAt(FADE_IN_AT), spotPlace);
          const fits = startX + DOT_GAP + text.getComputedTextLength() <= rightEdge;
          text.setAttribute("x", String(fits ? DOT_GAP : -DOT_GAP));
          text.setAttribute("text-anchor", fits ? "start" : "end");
        }
      }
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
  }, [videoRef, spotPlace, lineCount]);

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
          {story.plotLines.map((line, index) => (
            <text key={line} {...LABEL} y={17 * (index + 1)} fontSize={12.5}>
              {line}
            </text>
          ))}
        </g>
        {story.spot && (
          <g ref={spotRef}>
            <circle r={4} fill="#fff" stroke="rgba(12,20,14,0.75)" strokeWidth={1.5} />
            <text ref={spotTextRef} {...LABEL} y={4} fontSize={12.5}>
              {story.spot.text}
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}
