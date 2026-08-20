import { Trophy, Users, Swords, Gamepad2, Calendar, Target, ShieldCheck } from "lucide-react";
import Reveal from "@/components/shared/Reveal";
import StaggerGroup, { itemVariants } from "@/components/shared/StaggerGroup";
import Blob from "@/components/public/Blob";
import { motion } from "framer-motion";

const games = [
  {
    title: "Mobile Legends: Bang Bang",
    genre: "MOBA Mobile",
    activeRoster: "5 Main + 2 Sub",
    badge: "Official Tournament Roster",
    desc: "Divisi kompetitif utama UCC yang aktif didelegasikan dalam berbagai turnamen kampus, regional, dan scrim terjadwal.",
  },
  {
    title: "Community Sparring & Fun Match",
    genre: "Casual / Multi-Title",
    activeRoster: "Open Member",
    badge: "Community Hub",
    desc: "Wadah mabar santai dan sparring internal anggota komunitas untuk menjaring potensi dan bibit player baru.",
  },
  {
    title: "Future Titles Incubation",
    genre: "Exploration",
    activeRoster: "TBD",
    badge: "Coming Soon",
    desc: "Eksplorasi cabang game kompetitif lain sesuai minat anggota untuk persiapan pembentukan roster divisi baru.",
  },
];

const stats = [
  { label: "Turnamen Diikuti", value: "10+" },
  { label: "Official MLBB Team", value: "1 Squad" },
  { label: "Active Players", value: "25+" },
  { label: "Weekly Scrims", value: "3x" },
];

export default function Esport() {
  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      {/* Background Ambience Blobs */}
      <Blob
        className="top-20 -left-20 w-72 h-72 lg:w-96 lg:h-96 opacity-30"
        color="#90CAF9"
      />
      <Blob
        className="top-96 -right-20 w-80 h-80 lg:w-[450px] lg:h-[450px] opacity-25"
        color="#42A5F5"
        delay={1}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header Hero Section */}
        <StaggerGroup className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            variants={itemVariants}
            className="eyebrow inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ucc-blue-50 text-ucc-blue-700 text-xs font-semibold uppercase tracking-wider mb-4 border border-ucc-blue-100"
          >
            <Gamepad2 size={14} className="text-ucc-blue-600" />
            Divisi E-Sport UCC
          </motion.span>
          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight mb-4"
          >
            Competitive Spirit, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ucc-blue-600 to-ucc-blue-400">
              Championship Mindset.
            </span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="font-body text-ucc-slate text-base sm:text-lg leading-relaxed"
          >
            Wadah pembinaan talenta esports mahasiswa UCC yang berfokus pada ekosistem Mobile Legends:
            Bang Bang melalui manajemen tim, latihan strategi berkala, dan partisipasi kejuaraan.
          </motion.p>
        </StaggerGroup>

        {/* Stats Grid */}
        <Reveal direction="up" className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card-noHover p-6 rounded-2xl text-center flex flex-col items-center justify-center border border-ucc-blue-50"
              >
                <span className="font-display font-black text-3xl sm:text-4xl text-ucc-blue-600 mb-1">
                  {stat.value}
                </span>
                <span className="font-body text-xs sm:text-sm font-medium text-ucc-slate">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Game Division Showcase */}
        <div className="mb-20">
          <Reveal direction="up" className="mb-8 text-center sm:text-left">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Roster & Game Branches
            </h2>
            <p className="font-body text-ucc-slate text-sm sm:text-base">
              Fokus cabang aktif dan program pembinaan komunitas.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {games.map((game, idx) => (
              <Reveal key={game.title} direction="up" delay={idx * 0.1}>
                <div className="glass-card h-full p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 text-xs font-mono font-medium rounded-full bg-ucc-blue-50 text-ucc-blue-700 border border-ucc-blue-100">
                        {game.genre}
                      </span>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        {game.badge}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                      {game.title}
                    </h3>
                    <p className="font-body text-sm text-ucc-slate leading-relaxed mb-6">
                      {game.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-ucc-slate">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Users size={14} className="text-ucc-blue-600" />
                      {game.activeRoster}
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <ShieldCheck size={14} className="text-ucc-blue-600" />
                      Verified
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Division Core Activities */}
        <Reveal direction="up" className="mb-12">
          <div className="glass-card-noHover rounded-3xl p-8 sm:p-12 border border-ucc-blue-100">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-6 text-center">
              Fokus Kegiatan Divisi
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl bg-ucc-blue-50 text-ucc-blue-600 flex items-center justify-center mb-4">
                  <Swords size={24} />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 mb-2">
                  Regular MLBB Scrim
                </h3>
                <p className="font-body text-sm text-ucc-slate">
                  Latihan tanding terjadwal melawan tim kampus lain untuk menguji strategi drafting dan evaluasi mikro-makro.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl bg-ucc-blue-50 text-ucc-blue-600 flex items-center justify-center mb-4">
                  <Trophy size={24} />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 mb-2">
                  Tournament Delegation
                </h3>
                <p className="font-body text-sm text-ucc-slate">
                  Pengiriman delegasi resmi UCC pada kejuaraan Mobile Legends skala regional dan turnamen mahasiswa.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl bg-ucc-blue-50 text-ucc-blue-600 flex items-center justify-center mb-4">
                  <Calendar size={24} />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 mb-2">
                  Internal Fun Match
                </h3>
                <p className="font-body text-sm text-ucc-slate">
                  Sparring kasual berkala untuk menjaring player potensial dari seluruh anggota komunitas UCC.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}