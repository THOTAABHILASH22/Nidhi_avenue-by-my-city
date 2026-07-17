import { useEffect, useRef } from "react";

/**
 * Subscribes to the window "scroll" event with the callback throttled to
 * one invocation per animation frame (via requestAnimationFrame). This keeps
 * scroll-driven UI updates smooth while avoiding the performance cost of
 * running the handler on every single scroll event.
 *
 * The listener is registered exactly once per mount and is always cleaned
 * up on unmount, preventing duplicate listeners / memory leaks across
 * re-renders (the callback is stored in a ref so identity changes don't
 * cause the effect to re-run).
 */
export function useThrottledScroll(callback: (event: Event) => void, enabled = true) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    if (!enabled) return;

    let ticking = false;
    let rafId: number | null = null;

    const onScroll = (e: Event) => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(() => {
        callbackRef.current(e);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [enabled]);
}
