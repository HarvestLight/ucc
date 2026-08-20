import { Code2, Cpu, Gamepad2, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Blob from "../Blob";
import StaggerGroup, { itemVariants } from "@/components/shared/StaggerGroup";
import useScrollTo from "@/utils/useScrollTo";

const badges = [
  { icon: Code2, label: "Web" },
  { icon: Cpu, label: "Robotika" },
  { icon: Gamepad2, label: "Esport" },
];

export default function Hero() {
  const handleClick = useScrollTo();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-36 pb-24 lg:pt-40 lg:pb-32"
    >
      <Blob className="w-72 h-72 sm:w-130 sm:h-130 -top-40 -left-40" color="#90CAF9" opacity={0.4} duration={8} />
      <Blob className="w-64 h-64 sm:w-115 sm:h-115 top-10 -right-32" color="#42A5F5" opacity={0.3} duration={9} delay={1.2} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 flex justify-center items-center text-center">
        <StaggerGroup className="flex flex-col justify-center items-center">
          <motion.span
            variants={itemVariants}
            className="eyebrow inline-flex items-center gap-2 rounded-full border border-ucc-blue-200 bg-white/70 px-4 py-1.5 text-xs text-ucc-blue-700"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ucc-blue-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ucc-blue-600" />
            </span>
            pendaftaran anggota baru dibuka
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-ucc-blue-700"
          >
            Gabung UCC <span className="text-blue-300">Wujudkan</span>
            <br className="hidden sm:block" /> <span className="text-blue-300">Idemu</span> Jadi Karya Nyata
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-lg text-base sm:text-lg text-ucc-slate leading-relaxed"
          >
            Sudah 100+ mahasiswa belajar Web, Robotika, Esport, dan Android
            bersama UCC — dari nol hingga punya proyek dan portofolio sendiri.
            Sekarang giliranmu. Tidak perlu jago dulu, cukup mau mulai.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.a
              href="#gabung"
              onClick={(e) => handleClick(e, "#gabung")}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-ucc-blue-600 text-white font-semibold px-7 py-3.5 shadow-[0_14px_30px_-10px_rgba(30,136,229,0.55)] hover:bg-ucc-blue-700 transition-colors duration-200"
            >
              Gabung Sekarang
              <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
            </motion.a>
            <motion.a
              href="#program"
              onClick={(e) => handleClick(e, "#program")}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-ucc-blue-600 text-ucc-blue-600 font-semibold px-7 py-3.5 hover:bg-ucc-blue-50 transition-colors duration-200"
            >
              Lihat Program
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg"
          >
            {badges.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`flex items-center gap-2 rounded-2xl border border-ucc-blue-50 bg-white/80 px-3.5 py-3 shadow-[0_10px_25px_-16px_rgba(30,136,229,0.4)]
                  ${i === 2 ? "col-span-2 w-1/2 justify-center mx-auto sm:col-span-1 sm:w-full sm:justify-start" : ""}`}
              >
                <Icon size={17} className="text-ucc-blue-600 shrink-0" />
                <span className="text-sm font-medium text-ucc-blue-700">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </StaggerGroup>
      </div>
    </section>
  );
}
