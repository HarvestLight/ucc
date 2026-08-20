import Hero from '@/components/public/home-sections/Hero'
import ProgramSection from '@/components/public/home-sections/ProgramSection'
import WhySection from '@/components/public/home-sections/WhySection'
import DocumentationSection from '@/components/public/home-sections/DocumetationSection'
import FAQ from '@/components/public/home-sections/FAQ'
import CTA from '../../components/public/home-sections/CTA'
import ProjectShowcaseSection from '@/components/public/home-sections/ProjectShowcaseSection'
import Reveal from '@/components/shared/Reveal'
import { previewDocumentations } from '@/data/mock'
import { previewProjects } from "@/data/mock";

export default function Home(){
    return (
        <div>
            {/* Hero punya animasi masuk sendiri (langsung terlihat saat load) */}
            <Hero />

            <Reveal>
                <ProgramSection />
            </Reveal>

            <Reveal delay={0.05}>
                <WhySection />
            </Reveal>

            {/* aktivitas */}
            <Reveal>
                <DocumentationSection items={previewDocumentations} />
            </Reveal>

            <Reveal>
                <ProjectShowcaseSection projects={previewProjects} />
            </Reveal>

            <Reveal>
                <CTA/>
            </Reveal>

            <Reveal delay={0.05}>
                <FAQ />
            </Reveal>
        </div>
    )
}
