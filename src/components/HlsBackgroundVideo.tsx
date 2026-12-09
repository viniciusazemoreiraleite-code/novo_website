import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

interface HlsBackgroundVideoProps {
  src: string;
  flipped?: boolean;
  className?: string;
  /** When true, defers HLS initialization until the video nears the viewport. */
  lazy?: boolean;
}

export function HlsBackgroundVideo({
  src,
  flipped = false,
  className = "",
  lazy = false,
}: HlsBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(!lazy);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!lazy || shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [lazy, shouldLoad]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || reducedMotion) {
      if (video && reducedMotion) video.pause();
      return;
    }

    let hls: Hls | null = null;
    const onLoadedMetadata = () => {
      video.play().catch(() => {});
    };

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
      });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, onLoadedMetadata);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      video.addEventListener("loadedmetadata", onLoadedMetadata);
    }

    return () => {
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      if (hls) {
        hls.destroy();
      }
    };
  }, [src, shouldLoad, reducedMotion]);

  return (
    <video
      ref={videoRef}
      autoPlay={!reducedMotion}
      muted
      loop
      playsInline
      className={`absolute top-1/2 left-1/2 w-full h-full min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 ${
        flipped ? "scale-y-[-1]" : ""
      } ${className}`}
      aria-hidden="true"
    />
  );
}
