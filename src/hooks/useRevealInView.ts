"use client";

import { useEffect, useRef, useState } from "react";

export function useRevealInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => setIsVisible(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -4% 0px" }
    );

    // Ensure bottom-most blocks always reveal cleanly on tall monitors
    const checkScrollBottom = () => {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        reveal();
        observer.disconnect();
        window.removeEventListener("scroll", checkScrollBottom);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", checkScrollBottom, { passive: true });
    checkScrollBottom();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkScrollBottom);
    };
  }, []);

  return { ref, isVisible };
}
