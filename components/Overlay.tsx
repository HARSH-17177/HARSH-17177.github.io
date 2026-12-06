"use client";

import { motion, type MotionValue, useTransform } from "framer-motion";

type OverlayProps = {
  progress: MotionValue<number>;
};

export default function Overlay({ progress }: OverlayProps) {
  const introOpacity = useTransform(progress, [0, 0.1, 0.22], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.22], [0, -70]);
  const buildOpacity = useTransform(progress, [0.2, 0.3, 0.42], [0, 1, 0]);
  const buildY = useTransform(progress, [0.2, 0.42], [70, -45]);
  const bridgeOpacity = useTransform(progress, [0.5, 0.6, 0.74], [0, 1, 0]);
  const bridgeY = useTransform(progress, [0.5, 0.74], [65, -50]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <motion.div
        style={{ opacity: introOpacity, y: introY }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <span className="eyebrow mb-5">DevOps engineer · AI systems builder</span>
        <h1 className="max-w-5xl text-[clamp(3.2rem,10vw,9rem)] font-medium leading-[0.86] tracking-[-0.085em] text-[#f4f1eb]">
          Harsh Gupta<span className="text-[#c5f467]">.</span>
        </h1>
        <p className="mt-7 max-w-xl text-sm leading-6 tracking-[0.02em] text-white/75 sm:text-base">
          Building dependable cloud platforms and intelligent systems for the
          people who run them.
        </p>
      </motion.div>

      <motion.div
        style={{ opacity: buildOpacity, y: buildY }}
        className="absolute inset-0 flex items-center px-8 sm:px-16 lg:px-[13vw]"
      >
        <div className="max-w-3xl">
          <span className="eyebrow mb-6 block">01 / Reliable by design</span>
          <h2 className="text-[clamp(3rem,8vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.075em]">
            Cloud platforms
            <br />
            <span className="text-[#c5f467]">built to scale.</span>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/70 sm:text-base">
            Kubernetes, Azure, AWS, and delivery automation — made practical
            for teams shipping software.
          </p>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: bridgeOpacity, y: bridgeY }}
        className="absolute inset-0 flex items-center justify-end px-8 text-right sm:px-16 lg:px-[13vw]"
      >
        <div className="max-w-4xl">
          <span className="eyebrow mb-6 block">02 / Operations, with intelligence</span>
          <h2 className="text-[clamp(2.8rem,7.5vw,7rem)] font-medium leading-[0.9] tracking-[-0.075em]">
            From signals
            <br />
            <span className="text-white/55">to solutions.</span>
          </h2>
          <p className="ml-auto mt-7 max-w-md text-sm leading-7 text-white/70 sm:text-base">
            Exploring agentic AI, observability, and human-in-the-loop
            automation for real-world workflows.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
