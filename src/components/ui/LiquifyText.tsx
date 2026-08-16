"use client";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

export default function LiquifyText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  // Maps velocity to skew and vertical scale
  const skew = useTransform(scrollVelocity, [-2000, 2000], [-10, 10]);
  const scaleY = useTransform(scrollVelocity, [-2000, 2000], [1.2, 1.2]); // Subtle stretch

  const springConfig = { damping: 20, stiffness: 150 };
  const smoothSkew = useSpring(skew, springConfig);
  const smoothScale = useSpring(scaleY, springConfig);

  return (
    <motion.div
      style={{ skewY: smoothSkew, scaleY: smoothScale }}
      className={`inline-block origin-center ${className}`}
    >
      {children}
    </motion.div>
  );
}
