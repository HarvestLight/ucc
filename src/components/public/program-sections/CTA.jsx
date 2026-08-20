import { ArrowRight, MessageCircle } from "lucide-react";
import Blob from "@/components/public/Blob";

export default function CTASection() {
  return (
    <section className="relative px-6 lg:px-10 -mt-10 mb-10 lg:mb-16">
      <div className="relative max-w-6xl mx-auto rounded-4xl overflow-hidden bg-linear-to-br from-ucc-blue-700 via-ucc-blue-800 to-ucc-blue-900 shadow-[0_30px_80px_-25px_rgba(30,64,175,0.55)]">
        <Blob
          className="absolute -top-24 -left-16 w-72 h-72 opacity-40"
          color="#60A5FA"
        />
        <Blob
          className="absolute -bottom-28 -right-10 w-80 h-80 opacity-30"
          color="#93C5FD"
        />

        <div className="relative z-10 px-8 py-16 sm:px-14 sm:py-20 lg:py-24 flex flex-col items-center text-center">
          <span className="eyebrow text-xs text-ucc-blue-200">
            // konsultasi
          </span>

          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight max-w-2xl">
            Belum Yakin Program Mana yang Cocok?
          </h2>

          <p className="mt-5 text-ucc-blue-100 leading-relaxed max-w-xl">
            Ceritakan minatmu, kami bantu arahkan ke program yang paling pas.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center gap-4">

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 hover:border-white/50 transition-colors duration-300"
            >
              <MessageCircle size={16} />
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}