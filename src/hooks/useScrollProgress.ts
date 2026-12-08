import { useEffect, type RefObject } from "react";

export const useScrollProgress = (progressRef: RefObject<HTMLDivElement>) => {
  useEffect(() => {
    let frameId: number | null = null;
    const updateProgress = () => {
      frameId = null;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPosition = window.scrollY;
      const nextProgress =
        totalHeight > 0 ? (scrollPosition / totalHeight) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${nextProgress / 100})`;
      }
    };


    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [progressRef]);
};
