"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";

// A menu that opens on mouse hover or click, and closes on mouse leave,
// click outside, or Escape. Touch and pen input only toggle on tap.
export function useHoverMenu(closeDelay = 180) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointer = useRef("mouse");

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const close = useCallback(() => {
    clearTimer();
    setOpen(false);
  }, [clearTimer]);

  // Click outside and Escape, same idea as the old AuthButtons menu.
  // Listeners exist only while the menu is open.
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: globalThis.MouseEvent | TouchEvent) {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        close();
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, close]);

  // Clear any pending close timer on unmount.
  useEffect(() => clearTimer, [clearTimer]);

  // Goes on the container that wraps both the button and the panel.
  const hoverProps = {
    onPointerEnter: (event: PointerEvent) => {
      lastPointer.current = event.pointerType;
      if (event.pointerType !== "mouse") return;
      clearTimer();
      setOpen(true);
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      clearTimer();
      // Short delay so crossing the gap between button and panel doesn't close it.
      timer.current = setTimeout(() => setOpen(false), closeDelay);
    },
  };

  // Goes on the button.
  const triggerProps = {
    onPointerDown: (event: PointerEvent) => {
      lastPointer.current = event.pointerType;
    },
    onClick: (event: MouseEvent) => {
      clearTimer();
      // A mouse click right after hovering should keep the menu open, not flip it shut.
      // Keyboard (detail 0) and touch taps toggle.
      const isMouseClick = event.detail > 0 && lastPointer.current === "mouse";
      setOpen((prev) => (isMouseClick ? true : !prev));
    },
  };

  return { open, close, containerRef, hoverProps, triggerProps };
}