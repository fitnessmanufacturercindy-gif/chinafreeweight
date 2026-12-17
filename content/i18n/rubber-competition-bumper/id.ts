import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const indonesianBumperOverride: BumperOverride = {
  title: "Bumper Plate Karet Competition 450 mm | Pabrik & Supplier",
  description: "Bumper plate karet: diameter 450 mm, inti baja 50 mm, selisih berat maks. 10 g. Cetak FITNESS, angka kg saja, atau logo merek Anda.",
  h1: "Bumper plate karet tipe competition untuk distributor dan gym",
  intro: "Dalam pengadaan alat gym, bumper plate tipe competition ini adalah piringan barbel berbadan karet padat dengan diameter luar 450 mm. Lubang 50 mm diperkuat dengan inti baja dan selisih terhadap berat tertera paling banyak 10 g, dua ketentuan yang bisa dicantumkan distributor, pengelola gym, dan pemilik merek dalam spesifikasi pesanan.",
  categorySummary: "Piringan karet berdiameter 450 mm dengan lubang 50 mm berinti baja dan selisih berat maksimal 10 g.",
  updatedAt: "2026-12-08",
  ...bumperImages("Set piringan karet beraneka warna dengan tulisan FITNESS", [
    "Plat beban gym 5 kg abu-abu dengan angka berat di kedua sisi inti baja",
    "Piringan barbel 10 kg hijau dengan angka besar di atas tulisan KG",
    "Piringan karet 15 kg kuning dengan inti baja di tengah",
    "Plat beban karet 20 kg biru dengan penanda berat di kedua sisi",
    "Bumper plate karet 25 kg merah dengan inti baja 50 mm",
  ]),
  specs: {
    caption: "Ukuran dan penandaan piringan barbel",
    columns: ["Spesifikasi", "Keterangan"],
    rows: [
      ["Diameter luar", "450 mm"],
      ["Lubang tengah", "50 mm dengan inti baja"],
      ["Selisih berat", "Maksimal 10 g"],
      ["Pilihan berat", "5, 10, 15, 20 dan 25 kg"],
      ["Badan piringan", "Karet padat"],
      ["Cetakan standar", "FITNESS atau tanda berat dalam kg saja"],
    ],
  },
  colours: ["5 kg — abu-abu", "10 kg — hijau", "15 kg — kuning", "20 kg — biru", "25 kg — merah"],
  faqs: [
    { question: "Apa itu bumper plate?", answer: "Bumper plate adalah piringan beban untuk barbel dengan badan dari karet padat dan inti baja di lubang tengah. Model competition ini memiliki diameter luar 450 mm dan lubang tengah 50 mm." },
    { question: "Berapa diameter bumper plate 20 kg?", answer: "Diameter luarnya 450 mm." },
    { question: "Berapa ketebalan piringannya?", answer: "Ketebalan dikonfirmasi sesuai spesifikasi piringan yang Anda pesan." },
    { question: "Apa bedanya dengan plat besi?", answer: "Pada piringan ini, karet membentuk badan piringan dan baja digunakan di lubang tengah. Pada plat besi, logam membentuk badan piringan." },
    { question: "Apakah piringan bisa diberi logo merek kami?", answer: "Bisa. Anda menyetujui rancangan posisi dan ukuran logo sebelum pabrik membuat cetakan dan memproduksi piringan." },
    { question: "Berapa minimum pemesanannya?", answer: "Minimum pemesanan dikonfirmasi untuk setiap produk dan spesifikasi." },
    { question: "Apakah kami bisa mengunjungi pabrik?", answer: "Bisa. Anda juga dapat mengatur audit atau pemeriksaan barang sebelum pengiriman." },
  ],
  customSections: [
    { id: "definition", heading: "Bumper plate adalah…", body: "Bagian utama plat beban gym ini terbuat dari karet. Inti baja membentuk dudukan pada lubang tengah, tempat piringan bertemu dengan selongsong barbel." },
    {
      id: "faq", heading: "Pertanyaan yang sering diajukan distributor", show: ["faq"],
      links: [
        { href: "/id/blog/piring-beban-vs-bumper-plate", label: "Membandingkan konstruksi piringan beban dan bumper plate" },
        { href: "/id/blog/ketebalan-bumper-plate-kapasitas-barbel", label: "Memeriksa kapasitas selongsong sebelum memesan" },
      ],
    },
    {
      id: "specifications", heading: "Spesifikasi dan kode warna", show: ["specs", "colours", "gallery"],
      afterTable: "Angka besar di atas tulisan KG dicetak di posisi pukul sembilan dan tiga. Pilihan standar mencakup cetakan FITNESS dan penanda berat saja. Anda juga dapat mengajukan warna sesuai acuan merek.",
    },
    {
      id: "branding", heading: "Logo merek sendiri: rancangan, persetujuan, cetakan, produksi",
      body: "Siapkan berkas logo saat meminta penawaran. Lama pembuatan cetakan dan biaya cetakan jika ada dikonfirmasi dalam penawaran.",
      steps: ["Pabrik menyiapkan rancangan visual yang memperlihatkan letak dan ukuran logo pada piringan.", "Anda memeriksa dan menyetujui rancangan tersebut.", "Pabrik membuat cetakan berdasarkan rancangan yang disetujui.", "Pabrik memproduksi piringan dengan logo merek Anda."],
      examples: customLogoExamples([
        "Bumper plate biru muda 5 kg dengan logo merek sendiri di atas dan di bawah inti baja",
        "Bumper plate merah muda 10 kg dengan logo merek sendiri dalam kombinasi warna sesuai pesanan",
        "Bumper plate oranye 20 kg dengan logo merek sendiri di bagian atas dan bawah piringan",
      ]),
    },
    {
      id: "inspection", heading: "Kontrol berat (≤10 g) dan inspeksi",
      body: "Cocokkan hasil timbangan dengan angka pada piringan. Selisih antara keduanya paling banyak 10 g. Permukaan karetnya tahan aus dan gores, sehingga piringan tetap rapi saat dipajang atau dipakai dan distributor kembali memesan.\n\n### Yang perlu diperiksa saat membandingkan pemasok",
      list: ["Minta sampel dengan berat nominal yang sama, lalu cek hasil timbang dan kecocokan inti baja dengan selongsong barbel.", "Bandingkan tampilan permukaan, warna, dan keterbacaan angka pada sampel.", "Sepakati acuan logo, kemasan, dan kriteria inspeksi sebelum pesanan diproduksi."],
      links: [{ href: "/id/blog/cara-pembuatan-bumper-plate", label: "Cara pabrik membuat piringan bumper" }],
    },
    {
      id: "shipping", heading: "Pengiriman ke Indonesia: FOB/EXW, forwarder Anda sendiri",
      body: "Pengiriman umumnya menggunakan FOB atau EXW melalui Qingdao atau Tianjin. Anda dapat menunjuk perusahaan pengurusan angkutan sendiri. Ketentuan sampel gratis dikonfirmasi saat Anda mengajukan permintaan.",
    },
    {
      id: "inquiry", heading: "Ajukan kebutuhan stok atau proyek gym", show: ["inquiry"],
      body: "Sampaikan jumlah per berat, pilihan warna, kebutuhan logo dan kemasan, serta tujuan pengiriman kepada PowerBaseFit.",
      links: [{ href: "/id/kontak", label: "Hubungi PowerBaseFit untuk pesanan grosir" }],
    },
  ],
};
