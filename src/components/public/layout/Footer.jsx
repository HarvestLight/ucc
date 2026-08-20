import Reveal from "@/components/shared/Reveal";

export default function Footer() {
  return (
    <Reveal as="footer" duration={0.5} className="relative border-t border-ucc-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ucc-slate">
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-ucc-blue-600 text-white font-display font-extrabold text-[11px]">
            UC
          </span>
          <span className="font-medium text-ucc-blue-700">
            UCC — Umaha Coders Community
          </span>
        </div>
        <p>© {new Date().getFullYear()} UCC. Seluruh hak cipta dilindungi.</p>
      </div>
    </Reveal>
  );
}
