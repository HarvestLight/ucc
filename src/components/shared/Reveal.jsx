import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal
 * Membungkus section/element apapun agar muncul dengan animasi fade + slide
 * saat pertama kali masuk viewport (scroll-triggered).
 *
 * Props:
 * - as: tag/elemen pembungkus (default "div")
 * - direction: "up" | "down" | "left" | "right" (default "up")
 * - delay: delay dalam detik sebelum animasi mulai
 * - duration: durasi animasi
 * - distance: jarak geser dalam px
 * - once: hanya animasi sekali (default true)
 * - amount: seberapa besar elemen harus terlihat sebelum trigger (0-1)
 */
export default function Reveal({
  children,
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.6,
  distance = 28,
  once = true,
  amount = 0.2,
  className = "",
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  const offset = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  }[direction];

  if (shouldReduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
