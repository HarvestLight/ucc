export const previewDocumentations = [
     {
        id : 1,
        title: "Diklat Anggota UCC Tahun ke-6",
        date : "12 Januari 2025",
        type : "image",
        img_url : "https://res.cloudinary.com/dnywi8if2/image/upload/v1786780266/Diklat_VII_lbcvls.webp"
    },
    {
        id : 2,
        title : "Kelas mingguan program Robotik",
        date : "2 Febuary 2026",
        type : "image",
        img_url : "https://res.cloudinary.com/dnywi8if2/image/upload/v1786780228/dokumentasi_robotik_bghaew.webp"
    }, 
    {
        id : 3,
        title : "Kelas mingguan program Wesbite",
        date : "20 Oktober 2024",
        type : "image",
        img_url : "https://res.cloudinary.com/dnywi8if2/image/upload/v1786780227/dokumentasi_web_ly4psr.webp"

    }
]

export const programs = [
  {
    id: 1,
    slug: "web-development",
    name: "Web Development",
    level: "Pemula – Menengah",
    duration: "12 Pertemuan",
    members: 68,
    description:
      "Belajar membangun website dari dasar HTML/CSS sampai framework modern seperti React.",
    points: ["HTML, CSS, JavaScript", "React & Tailwind", "Project akhir portofolio"],
    img: "https://picsum.photos/id/0/600/400",
  },
  {
    id: 2,
    slug: "robotika",
    name: "Robotika",
    level: "Pemula",
    duration: "10 Pertemuan",
    members: 42,
    description:
      "Rakit dan program robot sederhana, dari sensor dasar sampai mikrokontroler.",
    points: ["Dasar elektronika", "Pemrograman Arduino", "Kompetisi robotik"],
    img: "https://picsum.photos/id/48/600/400",
  },
  {
    id: 3,
    slug: "esport",
    name: "Esport",
    level: "Semua Level",
    duration: "Berkelanjutan",
    members: 55,
    description:
      "Latihan rutin dan strategi tim untuk kompetisi game kompetitif tingkat kampus.",
    points: ["Latihan rutin mingguan", "Analisis strategi tim", "Turnamen internal"],
    img: "https://picsum.photos/id/96/600/400",
  }
];


export const previewProjects = [
  {
    id: 1,
    name: "Sistem Presensi QR",
    category: "Web Development",
    year: "2024",
    description:
      "Aplikasi presensi berbasis QR code untuk mempermudah pencatatan kehadiran anggota di setiap kegiatan UCC.",
    img: "https://picsum.photos/id/3/900/700",
  },
  {
    id: 2,
    name: "Smart Traffic Sign",
    category: "Robotika",
    year: "2024",
    description:
      "Prototipe rambu lalu lintas pintar hasil workshop robotika, mendeteksi kepadatan kendaraan secara real-time.",
    img: "https://picsum.photos/id/24/900/700",
  },
  {
    id: 3,
    name: "UCC Mobile App",
    category: "Android Development",
    year: "2023",
    description:
      "Aplikasi internal untuk anggota mengakses jadwal kelas, materi, dan pengumuman kegiatan UCC.",
    img: "https://picsum.photos/id/48/900/700",
  },
  {
    id: 4,
    name: "Line Follower Bot",
    category: "Robotika",
    year: "2023",
    description:
      "Robot pengikut jalur otomatis, dikembangkan sebagai proyek latihan dasar mikrokontroler dan sensor.",
    img: "https://picsum.photos/id/60/900/700",
  },
];