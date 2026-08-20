import { Link } from "react-router-dom";
import { BarChart3, MessageCircle } from "lucide-react";
import { programs } from "@/data/mock";
import ProgramCard from "@/components/public/program-sections/ProgramCard";
import CTA from '@/components/public/program-sections/CTA'
import ProgramStats from "@/components/public/program-sections/ProgramStats";
import Hero from "@/components/public/program-sections/Hero";
import Blob from '@/components/public/Blob'
import Reveal from "@/components/shared/Reveal";
import { motion } from "framer-motion";

const stats = [
  { label: "Program Aktif", value: `${programs.length}` },
  { label: "Total Peserta", value: "100+" },
  { label: "Batch Berjalan", value: "8" },
];

export default function Programs() {
  return (
    <main>

      <Hero />

      <Reveal>
        <section className="px-6 lg:px-10 mb-16 lg:mb-20">
          <div className="max-w-4xl mx-auto grid grid-cols-3 divide-x divide-ucc-blue-100 bg-white/60">
            {stats.map((stat) => (
              <ProgramStats key={stat.label} stat={stat} />
            ))}
          </div>
        </section>
      </Reveal>

      <section className="relative px-6 lg:px-10 pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-6 lg:gap-8">
          <Blob className="w-115 h-115 bottom-20 -right-20" color="#42A5F5" opacity={0.2} />
          {programs.map((program, i) => (
            <Reveal key={program.id} delay={(i % 2) * 0.1} amount={0.15}>
              <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
                <Link
                  to={`/programs/${program.slug}`}
                  className="group flex flex-col rounded-3xl overflow-hidden border border-ucc-blue-100 bg-white hover:shadow-[0_20px_45px_-20px_rgba(30,64,175,0.25)] transition-shadow duration-300"
                >
                  <ProgramCard program={program} />
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal>
        <CTA />
      </Reveal>
    </main>
  );
}
