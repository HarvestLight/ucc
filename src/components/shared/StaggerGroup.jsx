import { motion, useReducedMotion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * StaggerGroup
 * Bungkus sekumpulan elemen (misalnya isi Hero) agar muncul satu per satu
 * begitu halaman dimuat, bukan menunggu scroll. Setiap child langsung
 * gunakan `itemVariants` lewat <motion.div variants={itemVariants}>.
 */
export default function StaggerGroup({ children, className = "", ...rest }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
