"use client";

import { useEffect, useRef, type RefObject } from "react";
import type { HeroFieldExample, HeroFieldStory } from "@/content/types";
import {
  FIELD_SHOWN,
  LABEL_FADE_SECONDS,
  ROWS_LABEL_SHOWN,
  ROWS_SHOWN,
  SPOT_SHOWN,
  fieldAt,
  opacityAt,
  rowsAt,
  spotAt,
  visibleRightEdge,
} from "./hero-field-track";

interface HeroFieldOverlayProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  field: HeroFieldExample;
  story: HeroFieldStory;
}

/** Gap kept between a label and the right edge of the screen. */
const EDGE_GAP = 16;
/** Distance between a label's two lines of text. */
const LINE_GAP = 18;

const OUTLINE = {
  fill: "rgba(255,255,255,0.1)",
  stroke: "#fff",
  strokeWidth: 1.75,
  strokeLinejoin: "round",
} as const;

const LABEL = {
  fill: "#fff",
  stroke: "rgba(12,20,14,0.85)",
  strokeWidth: 3.5,
  paintOrder: "stroke",
  strokeLinejoin: "round",
} as const;

const NAME = { ...LABEL, fontSize: 14, fontWeight: 700 } as const;
const FIGURE = { ...LABEL, y: LINE_GAP, fontSize: 14, fontWeight: 600 } as const;

/** Keeps a label at its plot's corner, or pulls it left so its end stays on screen. */
function placeLabel(label: SVGGElement | null, x: number, y: number, rightEdge: number) {
  if (!label) return;
  const left = Math.min(x, rightEdge - label.getBBox().width);
  label.setAttribute("transform", `translate(${left} ${y})`);
}

/**
 * Outlines two plots in the drone video, one after the other, and keeps each pinned
 * to the ground as the camera moves. The SVG crops exactly like the video (cover, centred, top edge),
 * so both must keep the same alignment.
 */
export function HeroFieldOverlay({ videoRef, field, story }: HeroFieldOverlayProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const rowsRef = useRef<SVGGElement>(null);
  const rowsOutlineRef = useRef<SVGPolygonElement>(null);
  const rowsLabelRef = useRef<SVGGElement>(null);
  const fieldRef = useRef<SVGGElement>(null);
  const fieldOutlineRef = useRef<SVGPolygonElement>(null);
  const fieldLabelRef = useRef<SVGGElement>(null);
  const spotRef = useRef<SVGCircleElement>(null);
  const sample = `(${field.sampleLabel.toLowerCase()})`;

  useEffect(() => {
    const video = videoRef.current;
    const svg = svgRef.current;
    const rows = rowsRef.current;
    const greenField = fieldRef.current;
    if (!video || !svg || !rows || !greenField) return;
    let frame = 0;

    const draw = () => {
      const time = video.currentTime;
      const rowsOpacity = opacityAt(time, ROWS_SHOWN);
      const fieldOpacity = opacityAt(time, FIELD_SHOWN);
      rows.style.opacity = String(rowsOpacity);
      greenField.style.opacity = String(fieldOpacity);
      const { width, height } = svg.getBoundingClientRect();
      if (width === 0) return;
      const rightEdge = visibleRightEdge(width, height) - EDGE_GAP;

      if (rowsOpacity > 0) {
        const corners = rowsAt(time);
        rowsOutlineRef.current?.setAttribute("points", corners.join(" "));
        // Below the plot: above it, the label would slide under the menu bar.
        const label = rowsLabelRef.current;
        placeLabel(label, corners[6]!, corners[7]! + 15, rightEdge);
        if (label) {
          label.style.opacity = String(opacityAt(time, ROWS_LABEL_SHOWN, LABEL_FADE_SECONDS));
        }
      }

      if (fieldOpacity === 0) return;
      const points = fieldAt(time);
      fieldOutlineRef.current?.setAttribute("points", points.slice(0, 10).join(" "));
      placeLabel(fieldLabelRef.current, points[0]!, points[1]! - 13 - LINE_GAP, rightEdge);
      const spot = spotRef.current;
      if (spot) {
        spot.setAttribute("transform", `translate(${spotAt(points).join(" ")})`);
        spot.style.opacity = String(opacityAt(time, SPOT_SHOWN));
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
  }, [videoRef]);

  return (
    <svg
      ref={svgRef}
      aria-hidden
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMin slice"
      className="font-grotesk absolute inset-0 hidden h-full w-full xl:block"
    >
      <g ref={rowsRef} style={{ opacity: 0 }}>
        <polygon ref={rowsOutlineRef} {...OUTLINE} />
        <g ref={rowsLabelRef}>
          <text {...NAME}>
            {field.plots.rows} {sample}
          </text>
          <text {...FIGURE}>{story.rowsFigure}</text>
        </g>
      </g>
      <g ref={fieldRef} style={{ opacity: 0 }}>
        <polygon ref={fieldOutlineRef} {...OUTLINE} />
        <g ref={fieldLabelRef}>
          <text {...NAME}>
            {field.plots.field} {sample}
          </text>
          <text {...FIGURE}>{story.fieldFigure}</text>
        </g>
        {story.fieldSpot && (
          <circle
            ref={spotRef}
            r={4.5}
            fill="#fff"
            stroke="rgba(12,20,14,0.75)"
            strokeWidth={1.5}
            style={{ opacity: 0 }}
          />
        )}
      </g>
    </svg>
  );
}
