"use client";
import { useState, type FocusEvent, type PointerEvent } from "react";

export function useAutoplay() {
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  return {
    playing,
    running: playing && !hovered && !focused,
    stop: () => setPlaying(false),
    toggle: () => {
      setPlaying(!playing);
      setHovered(false);
      setFocused(false);
    },
    area: {
      onPointerEnter: (e: PointerEvent) => setHovered(e.pointerType === "mouse"),
      onPointerLeave: () => setHovered(false),
      onFocus: (e: FocusEvent) => setFocused(e.target.matches(":focus-visible")),
      onBlur: () => setFocused(false),
    },
  };
}

export type Autoplay = ReturnType<typeof useAutoplay>;
