import Blob from "@/components/public/Blob"

export default function OriginStorySection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto md:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="w-full lg:w-1/2">
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
              Berawal dari Ruang yang Belum Ada
            </h2>

            <div className="mt-6 flex flex-col gap-4 text-ucc-slate leading-relaxed text-justify md:text-left">
              <p className="indent-8">
                Pada tahun <strong className="text-ucc-blue-700">2018</strong>,
                sekelompok mahasiswa menyadari satu hal: rasa penasaran mereka
                terhadap teknologi tidak sepenuhnya terjawab hanya lewat
                perkuliahan di kelas. Ada banyak hal ingin dipelajari lebih
                dalam, dicoba langsung, dan dibicarakan bersama orang-orang
                dengan minat yang sama — namun ruang untuk itu belum tersedia.
              </p>
              <p className="indent-8">
                Dari kebutuhan sederhana itulah UCC lahir. Bukan sebagai
                organisasi formal yang dibentuk dari atas, melainkan sebagai
                wadah yang tumbuh dari inisiatif bersama untuk saling belajar,
                bereksperimen, dan berkembang di bidang teknologi tanpa
                batasan jurusan maupun angkatan.
              </p>
              <p className="indent-8">
                Sejak itu, apa yang dimulai sebagai kumpulan kecil mahasiswa
                dengan semangat yang sama, perlahan tumbuh menjadi komunitas
                yang terus membuka ruang belajar bagi siapa pun yang ingin
                mendalami teknologi — dari nol sekalipun.
              </p>
            </div>
          </div>

          <div className="w-11/12 lg:w-1/2">
            <div className="aspect-4/3 rounded-[28px] -rotate-4 overflow-hidden bg-ucc-blue-50">
              <img
                src="https://picsum.photos/id/180/700/560"
                alt="Awal mula UCC"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}