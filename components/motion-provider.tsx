"use client";
import { useEffect } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const pathname = usePathname();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1,
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) => !!node.closest("dialog, [data-lenis-prevent]"),
    });
    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const anchors = (event: MouseEvent) => {
      const a = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (
        !a ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname)
        return;
      if (!url.hash) {
        event.preventDefault();
        history.pushState(null, "", url.pathname);
        lenis.scrollTo(0, { duration: 1 });
        return;
      }
      const target = document.getElementById(
        decodeURIComponent(url.hash.slice(1)),
      );
      if (!target) return;
      event.preventDefault();
      history.pushState(null, "", url.hash);
      lenis.scrollTo(target.id === "home" ? 0 : target, {
        offset: ["work", "home", "ai-builders"].includes(target.id) ? 0 : -100,
        duration: 1,
      });
    };
    document.addEventListener("click", anchors, true);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", anchors, true);
      lenis.destroy();
    };
  }, [reduced, pathname]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
