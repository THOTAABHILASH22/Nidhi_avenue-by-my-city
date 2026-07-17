import { useEffect } from "react";

/**
 * Disables background page scrolling while `isLocked` is true (e.g. whenever
 * a modal, lightbox, or popup is open), and always restores the previous
 * value on close/unmount so scrolling never gets stuck disabled.
 */
export function useBodyScrollLock(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLocked]);
}
