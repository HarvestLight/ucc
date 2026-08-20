import Blob from "../Blob"
import { FolderGit2, Users, Sparkles} from "lucide-react";

export default function WhySection(){
    return (
        <section className="relative w-full flex justify-center pt-18 lg:pt-32 pb-16">
            <Blob className="w-40 h-40 top-1/2 right-0 -translate-y-1/2 -trasnslate-x-1/2" color="#42A5F5" opacity={1} />

            <div className="w-10/12 lg:w-3/4 min-h-50 flex flex-col justify-center text-center">
                <span className="eyebrow text-xs text-ucc-blue-600">// 03_Kenapa? </span>
                <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl text-ucc-blue-700 tracking-tight">
                    Kenapa Harus Bergabung UCC?
                </h2>
                <p className="mt-4 text-ucc-slate leading-relaxed">
                    Di Umaha Coders Community, kamu tidak cuma belajar teori coding,
                    tapi langsung membangun proyek nyata,
                    mengasah skill teknis, dan tumbuh bersama komunitas tech yang suportif.
                </p>
                <div className="flex flex-col md:flex-row justify-center gap-3 md:gap-10 mt-10">
                    <span className="flex justify-center gap-2 px-4 py-3.5 rounded-4xl bg-ucc-blue-700 text-white font-semibold shadow-lg shadow-ucc-blue-100">
                        <Sparkles /> 
                        Berbagi Pengetahuan
                    </span>
                    <span className="flex justify-center gap-2 px-4 py-3.5 rounded-4xl bg-ucc-blue-700 text-white font-semibold shadow-lg shadow-ucc-blue-100">
                        <Users/>
                        Kolaborasi 
                    </span>
                    <span className="flex justify-center gap-2 px-4 py-3.5 rounded-4xl bg-ucc-blue-700 text-white font-semibold shadow-lg shadow-ucc-blue-100">
                        <FolderGit2 />
                        Portofolio Nyata
                    </span>
                </div>
            </div>
        </section>
    )
}