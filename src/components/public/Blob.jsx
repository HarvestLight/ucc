import { motion, useReducedMotion } from "framer-motion";

export default function Blob({
  className = "",
  color = "#90CAF9",
  opacity = 0.35,
  duration = 8,
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion();

  // Menggunakan radial gradient tanpa filter: blur()
  const backgroundStyle = {
    background: `radial-gradient(circle, ${color} 0%, rgba(255,255,255,0) 70%)`,
    opacity,
  };

  if (shouldReduceMotion) {
    return (
      <div
        className={`blob-gradient ${className}`}
        style={backgroundStyle}
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.div
      className={`blob-gradient ${className}`}
      style={backgroundStyle}
      aria-hidden="true"
      initial={{ scale: 0.95 }}
      animate={{ scale: [0.95, 1.05, 0.95] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}