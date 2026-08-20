import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ProjectShowcaseSection({projects}) {
  const [active, setActive] = useState(0);

  return (
    <section id="projek" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl">
          <span className="eyebrow text-xs text-ucc-blue-600">// hasil_karya</span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
            Project Showcase
          </h2>
          <p className="mt-4 text-ucc-slate leading-relaxed">
            Beberapa karya nyata yang lahir dari kelas dan kolaborasi anggota UCC.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Kolom kiri: daftar project */}
          <div className="flex flex-col">
            {projects.map((project, index) => (
              <button
                key={project.id}
                onMouseEnter={() => setActive(index)}
                onClick={() => setActive(index)}
                className={`group text-left py-5 border-b transition-colors duration-300 ${
                  active === index ? "border-ucc-blue-200" : "border-ucc-blue-50"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-display text-sm transition-colors duration-300 ${
                        active === index ? "text-ucc-blue-600" : "text-ucc-blue-200"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display font-bold text-xl sm:text-2xl tracking-tight transition-colors duration-300 ${
                        active === index ? "text-ucc-blue-700" : "text-ucc-slate/70"
                      }`}
                    >
                      {project.name}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className={`shrink-0 transition-all duration-300 ${
                      active === index
                        ? "text-ucc-blue-600 translate-x-0 opacity-100"
                        : "text-ucc-blue-200 -translate-x-1 opacity-0"
                    }`}
                  />
                </div>

                {/* Detail muncul cuma di item yang aktif */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    active === index ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm text-ucc-slate leading-relaxed pr-8">
                      {project.description}
                    </p>
                    <span className="inline-block mt-2 text-xs font-medium text-ucc-blue-400">
                      {project.category} · {project.year}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Kolom kanan: preview gambar, crossfade sesuai item aktif */}
          <div className="relative aspect-4/3 rounded-[28px] overflow-hidden bg-ucc-blue-50">
            {projects.map((project, index) => (
              <img
                key={project.id}
                src={project.img}
                alt={project.name}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  active === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}