import Blob from "@/components/public/Blob"
import AboutStats from "@/components/public/about-sections/AboutStats";
import Hero from "@/components/public/about-sections/Hero";
import ProofSection from "@/components/public/about-sections/ProofSection";
import OriginStorySection from "@/components/public/about-sections/OriginStorySection";
import Reveal from "@/components/shared/Reveal";

export default function About(){
    const stats = [
        { label: "Anggota", value: "100+" },
        { label: "Program Berjalan", value: "3" },
        { label: "Kegiatan Terlaksana", value: "20+" },
        { label: "Tahun Berdiri", value: "2018" },
    ];


    return (
        <section id="about" className="relative pb-24 pt-20 lg:pb-32 lg:pt-24 overflow-hidden">
            <Blob className="w-125 h-125 top-0 -right-56" color="#42A5F5" opacity={0.28} />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
                <Reveal>
                    <Hero />
                </Reveal>

                <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <Reveal key={stat.label} delay={i * 0.08} distance={20}>
                            <AboutStats stat={stat} />
                        </Reveal>
                    ))}
                </div>
                <Blob className="w-72 h-72 bottom-5 right-0" color="#42A5F5" opacity={0.4} />
                <Reveal>
                    <OriginStorySection />
                </Reveal>
            </div>

            <Blob className="w-125 h-125 bottom-1/4 -left-56" color="#42A5F5" opacity={0.28} />
            <Blob className="w-72 h-72 -bottom-10 right-0" color="#42A5F5" opacity={0.28} />
            <Reveal>
                <ProofSection />
            </Reveal>
        </section>
    )
}
