import { motion, useReducedMotion } from "framer-motion";

export default function Reveal({
  children,
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.45,
  distance = 20,
  once = true,
  amount = 0.15,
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
      viewport={{ once, amount, margin: "0px 0px -40px 0px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ willChange: "transform, opacity", transform: "translateZ(0)" }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}