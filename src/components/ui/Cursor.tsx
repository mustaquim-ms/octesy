"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [hoverType, setHoverType] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 800, damping: 40, mass: 0.2 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    // SSR Safe check for touch devices
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const moveMouse = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setCoords({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      const isInspectable = !!target.closest(
        "img, [data-project], .audit-card",
      );
      const isAction = !!target.closest("button, a, input, select");
      const isText = !!target.closest("h1, h2, h3, p, span");

      if (isAction) setHoverType("action");
      else if (isInspectable) setHoverType("inspect");
      else if (isText) setHoverType("text");
      else setHoverType(null);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveMouse);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[99999] transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <motion.div
        className="absolute flex items-center justify-center"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hoverType ? (hoverType === "inspect" ? 140 : 100) : 30,
          height: hoverType ? (hoverType === "inspect" ? 140 : 100) : 30,
          rotate: hoverType ? 0 : 45,
        }}
      >
        {[0, 90, 180, 270].map((rotation) => (
          <motion.div
            key={rotation}
            className="absolute w-4 h-4 border-[#8CC63F]"
            style={{
              rotate: rotation,
              top: 0,
              left: 0,
              borderLeftWidth: 2,
              borderTopWidth: 2,
            }}
            animate={{ opacity: isVisible ? 1 : 0, scale: hoverType ? 1 : 0.8 }}
          />
        ))}

        <motion.div
          className="absolute -top-12 left-0 flex flex-col items-start gap-1 font-mono text-[9px] font-black tracking-widest text-[#8CC63F]"
          animate={{ opacity: hoverType ? 1 : 0, y: hoverType ? 0 : 10 }}
        >
          <span className="bg-black/80 px-1 border-l-2 border-[#8CC63F]">
            {hoverType === "action"
              ? "CMD_READY"
              : hoverType === "inspect"
                ? "SCAN_AUDIT_DATA"
                : "SYS_IDLE"}
          </span>
          <span className="text-[7px] text-zinc-500 opacity-50">
            OCTESY_SOC_v2.01
          </span>
        </motion.div>

        <motion.div
          className="absolute -bottom-10 right-0 font-mono text-[7px] text-[#8CC63F] opacity-50 flex gap-2"
          animate={{ opacity: hoverType ? 0.8 : 0 }}
        >
          <span>X:{coords.x.toString().padStart(4, "0")}</span>
          <span>Y:{coords.y.toString().padStart(4, "0")}</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute flex items-center justify-center"
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          className="w-1.5 h-1.5 bg-[#8CC63F] rounded-full shadow-[0_0_10px_#8CC63F]"
          animate={{
            scale: hoverType ? [1, 1.8, 1] : 1,
            boxShadow: hoverType ? "0 0 15px #8CC63F" : "0 0 5px #8CC63F",
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
        <motion.div
          className="absolute w-6 h-6 border border-[#8CC63F]/30 rounded-full"
          animate={{ scale: hoverType ? 1.5 : 0, opacity: hoverType ? 1 : 0 }}
        />
      </motion.div>
    </div>
  );
}
