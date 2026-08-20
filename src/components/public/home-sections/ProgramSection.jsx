import { Code2, Cpu, Gamepad2, Smartphone, ArrowUpRight } from "lucide-react";
import Blob from "../Blob";

export default function ProgramSection(){
    const programList = [
    {
        id: "web",
        icon: "Code2",
        nama: "Web Development",
        kategori: "Web",
        badgeColor: "bg-blue-50 text-blue-700 border border-blue-200",
        deskripsi:
        "Belajar membangun website modern dari dasar HTML/CSS hingga framework front-end dan back-end melalui studi kasus nyata.",
    },
    {
        id: "robotika",
        icon: "Cpu",
        nama: "Robotika",
        kategori: "Robotika",
        badgeColor: "bg-sky-50 text-sky-700 border border-sky-200",
        deskripsi:
        "Eksplorasi dasar elektronika, mikrokontroler, dan pemrograman robot untuk kompetisi maupun proyek riset terapan.",
    },
    {
        id: "esport",
        icon: "Gamepad2",
        nama: "Esport",
        kategori: "Esport",
        badgeColor: "bg-indigo-50 text-indigo-700 border border-indigo-200",
        deskripsi:
        "Pelatihan strategi, kerja sama tim, dan mental bertanding untuk mempersiapkan anggota mengikuti turnamen esport kampus.",
    }
    ];

    const iconMap = { Code2, Cpu, Gamepad2, Smartphone };

    return (
      <section id="program" className="relative py-24 lg:py-32 overflow-hidden">
      <Blob className="w-115 h-115 top-20 -right-20" color="#90CAF9" opacity={0.3} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl">
          <span className="eyebrow text-xs text-ucc-blue-600">// 02_program</span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
            Program yang Tersedia
          </h2>
          <p className="mt-4 text-ucc-slate leading-relaxed">
            Empat jalur belajar utama yang bisa dipilih sesuai minat, masing-masing
            dibimbing oleh koordinator dan mentor berpengalaman.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programList.map((k) => {
            const Icon = iconMap[k.icon];
            return (
              <div
                key={k.id}
                className="glass-card group rounded-[20px] p-7 flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-ucc-blue-50 text-ucc-blue-600">
                    <Icon size={22} />
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-ucc-blue-200 group-hover:text-ucc-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>

                <span
                  className={`mt-5 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${k.badgeColor}`}
                >
                  {k.kategori}
                </span>

                <h3 className="mt-3 font-display font-bold text-lg text-ucc-blue-700">
                  {k.nama}
                </h3>
                <p className="mt-2 text-sm text-ucc-slate leading-relaxed">
                  {k.deskripsi}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    )
}