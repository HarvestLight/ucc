const proofPoints = [
  {
    id: 1,
    tag: "Kepedulian Sosial",
    title: "Teknologi yang Menyentuh, Bukan Cuma Diajarkan",
    description:
      "Berbagi bukan cuma soal ilmu di kelas. Anggota UCC turun langsung ke panti asuhan, berbagi waktu dan keceriaan — membuktikan bahwa semangat teknologi kami selalu berjalan bareng kepedulian ke sesama.",
    img: "https://picsum.photos/id/177/700/560",
  },
  {
    id: 2,
    tag: "Berani Berkompetisi",
    title: "Dari Ruang Belajar ke Arena Pembuktian",
    description:
      "Ilmu yang dipelajari di kelas robotika nggak berhenti jadi teori. Lewat kompetisi robot sumo, anggota kami diuji langsung — strategi, presisi, dan mental bertanding di depan lawan sungguhan.",
    img: "https://picsum.photos/id/201/700/560",
  },
  {
    id: 3,
    tag: "Berbagi Ilmu ke Masyarakat",
    title: "Ilmu Kami, Bukan untuk Disimpan Sendiri",
    description:
        "Sudah banyak workshop yang kami selenggarakan, baik untuk umum maupun internal anggota. Hal tersebut jadi bukti bahwa apa yang dipelajari di UCC nggak cuma buat diri sendiri. Kami percaya, ilmu paling berharga adalah yang diteruskan ke orang lain.",
    img: "https://picsum.photos/id/250/700/560",
    }
];

export default function ProofSection() {
  return (
    <section className="relative py-18 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl">
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
            Yang Kami Percaya, <span className=" bg-ucc-blue-700 text-white rounded-md px-2">Kami </span> 
            <span className="bg-ucc-blue-700 text-white rounded-md px-2 leading-16 ml-1"> Jalankan </span> 
          </h2>
          <p className="mt-4 text-ucc-slate leading-relaxed">
            Bukan sekadar kata-kata di halaman ini — begini caranya kami
            benar-benar mewujudkannya.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-20 lg:gap-28">
          {proofPoints.map((point, index) => {
            const isReversed = index % 2 === 1;

            return (
              <div
                key={point.id}
                className={`flex flex-col lg:flex-row items-center gap-5 lg:gap-16 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="aspect-5/4 rounded-[28px] overflow-hidden bg-ucc-blue-50">
                    <img
                      src={point.img}
                      alt={point.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="w-full lg:w-1/2">
                  <span className="inline-block px-3 py-1 rounded-full bg-ucc-blue-50 text-ucc-blue-600 text-xs font-semibold">
                    {point.tag}
                  </span>
                  <h3 className="mt-2 md:mt-4 font-display font-bold text-2xl sm:text-3xl text-ucc-blue-700 tracking-tight">
                    {point.title}
                  </h3>
                  <p className="mt-1 md:mt-4 text-ucc-slate leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}