import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Blob from "../Blob";

export default function FAQ() {
    const faqList = [
    {
        q: "Bagaimana cara bergabung dengan UCC?",
        a: "Pendaftaran dibuka setiap awal semester melalui formulir online yang diumumkan di media sosial resmi UCC. Setelah mengisi formulir, calon anggota akan mengikuti sesi onboarding singkat sebelum ditempatkan ke kelas pilihan.",
    },
    {
        q: "Apakah ada biaya pendaftaran atau iuran anggota?",
        a: "Pendaftaran UCC tidak dipungut biaya. Beberapa kegiatan tambahan seperti pelatihan bersertifikat eksternal atau kunjungan industri dapat memiliki biaya terpisah yang bersifat opsional dan diinformasikan di awal.",
    },
    {
        q: "Apakah boleh mengikuti lebih dari satu kelas?",
        a: "Anggota baru diarahkan memilih satu kelas utama terlebih dahulu agar fokus belajar lebih optimal. Setelah aktif minimal satu semester, anggota dapat mengajukan diri untuk mengikuti kelas tambahan.",
    },
    {
        q: "Apakah UCC terbuka untuk mahasiswa non-teknik?",
        a: "Tentu. UCC terbuka untuk seluruh mahasiswa lintas jurusan yang memiliki minat di bidang teknologi, tanpa memandang latar belakang akademik.",
    },
    ];


  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32 overflow-hidden">
      <Blob className="w-105 h-105 top-20 -left-40" color="#90CAF9" opacity={0.3} />

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-10">
        <div className="text-center">
          <span className="eyebrow text-xs text-ucc-blue-600">// 06_faq</span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-4 text-ucc-slate leading-relaxed">
            Belum menemukan jawaban? Hubungi kami langsung di section
            Contact.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-3.5">
          {faqList.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className="rounded-[18px] border border-ucc-blue-50 bg-white/85 shadow-[0_14px_35px_-22px_rgba(30,136,229,0.3)] overflow-hidden transition-colors duration-200 hover:border-ucc-blue-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display font-semibold text-[15px] text-ucc-blue-700">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-ucc-blue-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-ucc-slate leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
