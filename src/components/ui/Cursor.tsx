"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [hoverType, setHoverType] = useState<string | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 500, damping: 35, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement;

      // FEATURE 5: Detect Project images or specific containers
      const isInspectable = !!target.closest("img, [data-project]");

      if (target.closest("button, a")) {
        setHoverType("action");
      } else if (isInspectable) {
        setHoverType("inspect");
      } else if (target.closest("h1, h2, h3, p")) {
        setHoverType("text");
      } else {
        setHoverType(null);
      }
    };

    window.addEventListener("mousemove", moveMouse);
    return () => window.removeEventListener("mousemove", moveMouse);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999]">
      {/* THE VIEW_FINDER FRAME */}
      <motion.div
        className="absolute flex items-center justify-center"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hoverType ? (hoverType === "inspect" ? 120 : 80) : 15,
          height: hoverType ? (hoverType === "inspect" ? 120 : 80) : 15,
          rotate: hoverType ? 90 : 0,
        }}
      >
        {[0, 90, 180, 270].map((rotation) => (
          <motion.div
            key={rotation}
            className="absolute w-3 h-3 border-[#8CC63F]"
            style={{
              rotate: rotation,
              top: 0,
              left: 0,
              borderLeftWidth: 2,
              borderTopWidth: 2,
            }}
            animate={{
              opacity: hoverType ? 1 : 0,
              scale: hoverType ? 1 : 0.5,
            }}
          />
        ))}

        {/* DATA LABEL (Updated for Inspection) */}
        <motion.span
          className="absolute -right-16 top-0 font-mono text-[8px] text-[#8CC63F] font-black tracking-widest whitespace-nowrap bg-black px-1"
          animate={{
            opacity: hoverType ? 1 : 0,
            x: hoverType ? 0 : -10,
          }}
        >
          {hoverType === "action"
            ? "EXECUTE_CMD"
            : hoverType === "inspect"
              ? "DEBUG_VIEW_MODE"
              : "SCANNING_NODE"}
        </motion.span>
      </motion.div>

      {/* THE INNER CORE PULSE */}
      <motion.div
        className="absolute w-1.5 h-1.5 bg-[#8CC63F] rounded-full"
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hoverType ? [1, 1.5, 1] : 1 }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      />

      {/* CROSSHAIR LINES */}
      <motion.div
        className="absolute h-[1px] bg-[#8CC63F]/20"
        style={{
          left: 0,
          right: 0,
          y: mouseY,
          width: "100%",
          opacity: hoverType ? 0.3 : 0,
        }}
      />
      <motion.div
        className="absolute w-[1px] bg-[#8CC63F]/20"
        style={{
          top: 0,
          bottom: 0,
          x: mouseX,
          height: "100%",
          opacity: hoverType ? 0.3 : 0,
        }}
      />
    </div>
  );
}
