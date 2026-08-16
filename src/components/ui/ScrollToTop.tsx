"use client";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  // Create a smooth scale for the progress circle
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling down 400px
      if (window.pageYOffset > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          className="fixed left-8 bottom-10 z-[1000]"
        >
          <button
            onClick={scrollToTop}
            className="group relative w-16 h-16 bg-black rounded-full flex items-center justify-center shadow-2xl transition-transform active:scale-90"
          >
            {/* PROGRESS RING */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <motion.circle
                cx="32"
                cy="32"
                r="30"
                stroke="#8CC63F"
                strokeWidth="2"
                fill="none"
                style={{ pathLength, translateX: "0px", translateY: "0px" }}
                className="opacity-40"
              />
            </svg>

            {/* MECHANICAL ARROW */}
            <div className="relative z-10 text-white group-hover:text-[#8CC63F] transition-colors">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowUp size={24} strokeWidth={2.5} />
              </motion.div>
            </div>

            {/* DATA LABEL */}
            <span className="absolute -top-8 font-mono text-[8px] font-black text-zinc-400 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
              AXIS_RETURN
            </span>

            {/* GLOW EFFECT */}
            <div className="absolute inset-0 bg-[#8CC63F]/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
