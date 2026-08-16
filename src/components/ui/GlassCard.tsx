import { motion } from "framer-motion";

export const GlassCard = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className={`backdrop-blur-xl bg-white/40 border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-3xl ${className}`}
  >
    {children}
  </motion.div>
);
