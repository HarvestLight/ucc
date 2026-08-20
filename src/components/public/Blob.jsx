import { motion, useReducedMotion } from "framer-motion";

/**
 * Blob — glow ambient di background.
 * Sekarang "pop out": scale + opacity berdenyut halus tanpa henti,
 * memberi kesan cahaya hidup di belakang konten.
 */
export default function Blob({
  className = "",
  color = "#90CAF9",
  opacity = 0.35,
  duration = 7,
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div
        className={`blob ${className}`}
        style={{ background: color, opacity }}
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.div
      className={`blob ${className}`}
      style={{ background: color }}
      aria-hidden="true"
      initial={{ opacity: opacity * 0.7, scale: 0.9 }}
      animate={{
        opacity: [opacity * 0.7, opacity, opacity * 0.7],
        scale: [0.9, 1.12, 0.9],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
