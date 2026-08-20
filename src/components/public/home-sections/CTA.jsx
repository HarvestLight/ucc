import { ArrowRight, MessageCircle } from "lucide-react";
import Blob from '@/components/public/Blob'

export default function CTASection() {
  const imgCTA = "https://res.cloudinary.com/dnywi8if2/image/upload/v1787105362/cta_yukbrb.webp"

  return (
    <section id="gabung" className="relative py-24 lg:py-32 overflow-hidden">
      <Blob className="w-115 h-115 top-20 -right-20" color="#90CAF9" opacity={0.3} />
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 md:order-1 ">
            <span className="eyebrow text-xs text-ucc-blue-600">
              // gabung_sekarang
            </span>

            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
              Siap Ngembangin Skill Bareng UCC?
            </h2>

            <p className="mt-4 text-ucc-slate leading-relaxed max-w-md">
              Belajar, praktik, dan berkarya bareng komunitas yang sama-sama
              semangat. Daftar sekarang, mulai perjalananmu dari kelas
              pertama.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
                href="#daftar"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-ucc-blue-600 text-white font-semibold text-sm hover:bg-ucc-blue-700 transition-colors duration-300"
              >
                Daftar Sekarang
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-ucc-blue-200 text-ucc-blue-700 font-semibold text-sm hover:bg-ucc-blue-50 transition-colors duration-300"
              >
                <MessageCircle size={16} />
                Hubungi Kami
              </a>
            </div>
          </div>

          <div className="relative order-1 md:oder-2">
            <div className="aspect-4/3 rounded-3xl overflow-hidden bg-ucc-blue-50 shadow-sm shadow-[#61616179]">
              <img
                src={imgCTA}
                alt="Anggota UCC"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 left-6 flex items-center gap-3 bg-white rounded-2xl shadow-[0_10px_30px_-12px_rgba(30,64,175,0.25)] px-4 py-3">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/id/${100 + i}/64/64`}
                    alt=""
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <p className="text-xs font-semibold text-ucc-blue-700">
                30+ Anggota Aktif
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}