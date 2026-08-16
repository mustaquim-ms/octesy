"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

export default function MagneticCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(clientX - centerX);
    y.set(clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="py-60 bg-white text-center overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="w-[800px] h-[800px] bg-[#8CC63F]/5 blur-[160px] rounded-full mx-auto" />
      </div>

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-8xl md:text-[12rem] font-heading font-black tracking-tighter leading-none mb-20"
        >
          TRANSFORM <br /> YOUR <span className="text-[#8CC63F]">OCTESY.</span>
        </motion.h2>

        <div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="inline-block"
        >
          <motion.button
            style={{ x: springX, y: springY }}
            className="bg-black text-white px-20 py-10 rounded-full text-2xl font-heading font-bold hover:bg-[#8CC63F] hover:text-black transition-colors shadow-2xl"
          >
            INITIALIZE PROJECT
          </motion.button>
        </div>
      </div>
    </section>
  );
}
