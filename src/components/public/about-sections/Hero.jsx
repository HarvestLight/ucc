import { Target, Eye } from "lucide-react";


export default function Hero(){
    return (
        <>
        <div className="max-w-xl">
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
                Tentang UCC
            </h2>
            <p className="mt-4 text-ucc-slate leading-relaxed">
                Umaha Coders Community adalah unit kegiatan mahasiswa (UKM) yang
                berfokus pada pengembangan minat dan kompetensi teknologi
                mahasiswa melalui pembelajaran kolaboratif dan proyek nyata.
            </p>
            </div>

            <div className="mt-12 grid lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-[20px] p-8">
                <div className="flex items-center gap-2.5 mb-4">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-ucc-blue-50 text-ucc-blue-600">
                    <Eye size={18} />
                </span>
                <h3 className="font-display font-bold text-lg text-ucc-blue-700">Visi</h3>
                </div>
                <p className="text-ucc-slate leading-relaxed text-[15px]">
                Menjadi komunitas mahasiswa terdepan dalam melahirkan talenta
                teknologi yang kompeten, kolaboratif, dan siap berkontribusi
                bagi kampus maupun industri.
                </p>
            </div>

            <div className="glass-card rounded-[20px] p-8">
                <div className="flex items-center gap-2.5 mb-4">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-ucc-blue-50 text-ucc-blue-600">
                    <Target size={18} />
                </span>
                <h3 className="font-display font-bold text-lg text-ucc-blue-700">Misi</h3>
                </div>
                <ul className="text-ucc-slate leading-relaxed text-[15px] space-y-2 list-disc list-inside">
                <li>Menyelenggarakan pembelajaran terstruktur di setiap kelas.</li>
                <li>Membuka ruang praktik lewat proyek dan kompetisi.</li>
                <li>Membangun jejaring antar anggota, alumni, dan industri.</li>
                </ul>
            </div>
        </div>
        </>
    )
}