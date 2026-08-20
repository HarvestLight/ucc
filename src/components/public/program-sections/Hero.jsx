import Blob from '@/components/public/Blob'
import StaggerGroup, { itemVariants } from '@/components/shared/StaggerGroup'
import { motion } from 'framer-motion'

export default function Hero(){
    return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 px-6 lg:px-10 overflow-hidden">
          <Blob className="w-72 h-72 sm:w-130 sm:h-130 -top-40 -left-40" color="#90CAF9" opacity={0.4} duration={8} />
          <Blob className="w-64 h-64 sm:w-115 sm:h-115 top-10 -right-32" color="#42A5F5" opacity={0.3} duration={9} delay={1.2} />

        <StaggerGroup className="max-w-4xl mx-auto text-center">
          <motion.span variants={itemVariants} className="eyebrow text-xs text-ucc-blue-600">// program_kami</motion.span>
          <motion.h1 variants={itemVariants} className="mt-3 font-display font-extrabold text-3xl sm:text-5xl text-ucc-blue-700 tracking-tight">
            Pilih Jalur Belajarmu di UCC
          </motion.h1>
          <motion.p variants={itemVariants} className="mt-4 text-ucc-slate leading-relaxed max-w-2xl mx-auto">
            Setiap program dirancang dari dasar sampai praktik nyata, dibimbing
            langsung oleh pengurus dan alumni yang berpengalaman di bidangnya.
          </motion.p>
        </StaggerGroup>
    </section>
    )
}
