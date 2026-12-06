"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import Overlay from "@/components/Overlay";

const FRAME_COUNT = 75;
const FRAME_PATH = (frame: number) =>
  `/sequence/frame_${String(frame).padStart(2, "0")}_delay-0.067s.png`;

export default function ScrollyCanvas() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const [isReady, setIsReady] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const image = framesRef.current[index];
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !image?.complete || !image.naturalWidth) return;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    const targetWidth = Math.round(width * pixelRatio);
    const targetHeight = Math.round(height * pixelRatio);
    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.drawImage(
      image,
      (width - drawWidth) / 2,
      (height - drawHeight) / 2,
      drawWidth,
      drawHeight,
    );
  }, []);

  const renderCurrentFrame = useCallback(() => {
    drawFrame(frameIndexRef.current);
  }, [drawFrame]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextFrame = Math.min(
      FRAME_COUNT - 1,
      Math.round(progress * (FRAME_COUNT - 1)),
    );
    frameIndexRef.current = nextFrame;
    drawFrame(nextFrame);
  });

  useEffect(() => {
    let active = true;
    const images = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        if (!active) return;
        if (index === 0) setIsReady(true);
        if (index === frameIndexRef.current) drawFrame(index);
      };
      image.onerror = () => {
        console.error(`Unable to load animation frame: ${FRAME_PATH(index)}`);
      };
      image.src = FRAME_PATH(index);
      return image;
    });
    framesRef.current = images;
    if (images[0].complete && images[0].naturalWidth) setIsReady(true);

    const resizeObserver = new ResizeObserver(renderCurrentFrame);
    if (canvasRef.current) resizeObserver.observe(canvasRef.current);

    return () => {
      active = false;
      resizeObserver.disconnect();
      framesRef.current = [];
    };
  }, [drawFrame, renderCurrentFrame]);

  return (
    <section id="top" ref={sectionRef} className="relative h-[500vh] bg-[#090b0f]">
      <div className="sticky top-0 h-screen min-h-[560px] overflow-hidden bg-[#090b0f]">
        <canvas
          ref={canvasRef}
          aria-label="Animated portrait of Harsh Gupta"
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/35" />

        {!isReady && (
          <div className="absolute inset-0 z-10 grid place-items-center">
            <span className="eyebrow animate-pulse">Preparing the experience</span>
          </div>
        )}
        <Overlay progress={scrollYProgress} />
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-6 pb-7 sm:px-10 lg:px-16">
          <span className="eyebrow">DevOps · Cloud · Agentic systems</span>
          <span className="eyebrow hidden sm:block">Scroll to explore&nbsp; ↓</span>
          <span className="eyebrow sm:hidden">Scroll ↓</span>
        </div>
      </div>
    </section>
  );
}
