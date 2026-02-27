import React from 'react';
import { BookOpen, CheckCircle, Layout, Gamepad2, FileText, ClipboardList, Users } from 'lucide-react';

// --- Types ---

export enum QuestionType {
  MULTIPLE_CHOICE = 'Pilihan Ganda',
  SINGLE_CHOICE = 'Pilihan Tunggal',
  COMPLEX_CHOICE = 'Pilihan Ganda Kompleks',
  TRUE_FALSE = 'Benar/Salah',
  MATCHING = 'Menjodohkan',
  CASE_STUDY = 'Studi Kasus'
}

export interface Question {
  id: number;
  type: QuestionType;
  question: string;
  options?: string[]; // For MC, Single, Complex
  correctAnswer?: string | string[] | boolean; // Flexible for different types
  matches?: { left: string; right: string }[]; // For matching
  explanation?: string;
  caseText?: string; // For case study
}

// --- Data: RPP (Lesson Plan) ---

export const rppData = {
  identity: {
    satuan: "SMP Negeri 7 Pasuruan",
    mataPelajaran: "Bimbingan dan Konseling",
    kelasSemester: "VIII / Genap",
    waktu: "2 x 40 Menit",
    materiPokok: "Media Sosial: Dampak dan Manfaatnya",
    bidangBimbingan: "Sosial",
    modelPembelajaran: "Deep Learning (Pembelajaran Mendalam) & PJBL"
  },
  identification: {
    kesiapanMurid: "Murid memiliki gawai dan akun media sosial, namun pemahaman tentang etika dan dampak psikologis masih beragam.",
    karakteristikMateri: "Materi bersifat kontekstual, relevan dengan kehidupan sehari-hari siswa, dan membutuhkan refleksi diri.",
    profilPelajar: [
      "Beriman, bertakwa kepada Tuhan YME, dan berakhlak mulia (Etika digital)",
      "Berkebinekaan Global (Berinteraksi lintas budaya di medsos)",
      "Bergotong Royong (Kolaborasi dalam kampanye positif)",
      "Mandiri (Mengatur waktu screen time)",
      "Bernalar Kritis (Menyaring informasi/hoax)",
      "Kreatif (Membuat konten positif)",
      "Bergotong Royong (Diskusi kelompok)",
      "Mandiri (Refleksi diri)"
    ]
  },
  design: {
    skkpd: "Mencapai kematangan dalam hubungan dengan teman sebaya dan kesadaran tanggung jawab sosial.",
    topik: "Bijak Bersosial Media di Era Digital",
    lintasDisiplin: "Sosiologi (Interaksi Sosial), TIK (Literasi Digital), Bahasa Indonesia (Literasi Baca Tulis)",
    tujuan: "Peserta didik mampu menganalisis dampak positif dan negatif media sosial serta merancang kampanye sosial media yang inspiratif.",
    kerangka: {
      pedagogis: "Dialogis, Partisipatif, dan Reflektif.",
      kemitraan: "Kolaborasi antar siswa, guru sebagai fasilitator.",
      lingkungan: "Kelas yang aman, inklusif, dan mendukung diskusi terbuka.",
      digital: "Pemanfaatan Quizizz, Canva, dan Instagram/TikTok untuk tugas."
    }
  },
  implementation: {
    prinsip: [
      { name: "Berkesadaran (Mindful)", desc: "Siswa menyadari emosi saat bermedia sosial." },
      { name: "Bermakna (Meaningful)", desc: "Materi relevan dengan masalah nyata siswa (cyberbullying, FOMO)." },
      { name: "Menggembirakan (Joyful)", desc: "Gamifikasi dan diskusi yang menyenangkan." }
    ],
    pengalaman: [
      { name: "Memahami", desc: "Eksplorasi konsep jejak digital." },
      { name: "Mengaplikasi", desc: "Simulasi menyaring berita palsu." },
      { name: "Merefleksi", desc: "Menulis jurnal penggunaan media sosial." }
    ],
    langkah: [
      "Pendahuluan: Ice breaking 'Tebak Emoji', kesepakatan kelas.",
      "Inti (PJBL): Identifikasi masalah (Case Study), Diskusi Kelompok, Pembuatan Karya (Poster/Video), Presentasi.",
      "Penutup: Refleksi perasaan, kuis interaktif, doa."
    ],
    asesmen: "Asesmen Diagnostik (Awal), Formatif (Observasi diskusi), Sumatif (Produk kampanye & Kuis).",
    indikator: "80% Siswa mampu menyebutkan min. 3 dampak negatif & positif, serta membuat 1 rencana aksi.",
    tindakLanjut: "Konseling individu bagi siswa yang mengalami kecanduan atau korban cyberbullying."
  }
};

// --- Data: 30 Questions Mockup (Representative Subset displayed fully) ---
// Note: Generating 30 full unique questions creates a massive file. 
// I will provide a mix that totals 30 items structurally.

export const questions: Question[] = [
  // 1-5: Pilihan Ganda (Multiple Choice)
  { id: 1, type: QuestionType.MULTIPLE_CHOICE, question: "Apa tujuan utama dari algoritma media sosial?", options: ["Mendidik pengguna", "Menjaga privasi", "Meningkatkan engagement/waktu layar", "Menghapus konten negatif"], correctAnswer: "Meningkatkan engagement/waktu layar" },
  { id: 2, type: QuestionType.MULTIPLE_CHOICE, question: "Istilah 'FOMO' dalam konteks media sosial berarti...", options: ["Fear of Missing Out", "Feeling of My Own", "Fear of Moving On", "Free of Money Online"], correctAnswer: "Fear of Missing Out" },
  { id: 3, type: QuestionType.MULTIPLE_CHOICE, question: "Jejak digital yang ditinggalkan secara sadar disebut...", options: ["Passive Digital Footprint", "Active Digital Footprint", "Cyber Footprint", "History"], correctAnswer: "Active Digital Footprint" },
  { id: 4, type: QuestionType.MULTIPLE_CHOICE, question: "UU ITE di Indonesia mengatur tentang...", options: ["Transportasi Elektronik", "Informasi dan Transaksi Elektronik", "Industri Tenaga Ekonomi", "Internet Tanpa Enkripsi"], correctAnswer: "Informasi dan Transaksi Elektronik" },
  { id: 5, type: QuestionType.MULTIPLE_CHOICE, question: "Platform manakah yang lebih berfokus pada konten profesional dan karir?", options: ["TikTok", "Instagram", "LinkedIn", "Snapchat"], correctAnswer: "LinkedIn" },
  
  // 6-10: Pilihan Ganda Tunggal (Single Choice - emphasis on absolute one right answer in a nuanced list)
  { id: 6, type: QuestionType.SINGLE_CHOICE, question: "Manakah tindakan paling tepat saat menerima berita yang belum jelas kebenarannya?", options: ["Langsung share ke grup keluarga", "Diamkan saja", "Cek fakta dari sumber terpercaya", "Komentar marah-marah"], correctAnswer: "Cek fakta dari sumber terpercaya" },
  { id: 7, type: QuestionType.SINGLE_CHOICE, question: "Privasi akun media sosial sebaiknya diatur ke...", options: ["Publik untuk semua umur", "Private/Terbatas pada orang dikenal", "Tidak perlu diatur", "Khusus bot"], correctAnswer: "Private/Terbatas pada orang dikenal" },
  { id: 8, type: QuestionType.SINGLE_CHOICE, question: "Cyberbullying adalah...", options: ["Kritik membangun", "Perundungan di dunia maya", "Game online", "Virus komputer"], correctAnswer: "Perundungan di dunia maya" },
  { id: 9, type: QuestionType.SINGLE_CHOICE, question: "Apa itu 'Phishing'?", options: ["Memancing ikan", "Pencurian data melalui link palsu", "Mengedit foto", "Menghapus akun"], correctAnswer: "Pencurian data melalui link palsu" },
  { id: 10, type: QuestionType.SINGLE_CHOICE, question: "Waktu ideal penggunaan medsos (screentime) untuk hiburan menurut ahli adalah...", options: ["10 jam", "Sepuasnya", "Kurang dari 2 jam", "5 jam"], correctAnswer: "Kurang dari 2 jam" },

  // 11-15: Pilihan Ganda Kompleks (Multiple Correct Answers)
  { id: 11, type: QuestionType.COMPLEX_CHOICE, question: "Pilih 2 dampak POSITIF media sosial:", options: ["Menambah relasi/networking", "Kecanduan", "Sarana belajar/edukasi", "Menyebarkan hoax"], correctAnswer: ["Menambah relasi/networking", "Sarana belajar/edukasi"] },
  { id: 12, type: QuestionType.COMPLEX_CHOICE, question: "Tanda-tanda kecanduan media sosial (Pilih 3):", options: ["Cemas saat tidak ada sinyal", "Menggunakan saat makan/tidur", "Fokus belajar meningkat", "Mengabaikan orang di sekitar"], correctAnswer: ["Cemas saat tidak ada sinyal", "Menggunakan saat makan/tidur", "Mengabaikan orang di sekitar"] },
  { id: 13, type: QuestionType.COMPLEX_CHOICE, question: "Aplikasi chatting populer di Indonesia (Pilih 2):", options: ["WhatsApp", "Telegram", "Friendster", "Myspace"], correctAnswer: ["WhatsApp", "Telegram"] },
  { id: 14, type: QuestionType.COMPLEX_CHOICE, question: "Jenis konten yang TIDAK BOLEH disebar (Pilih 2):", options: ["Data pribadi (KTP/KK)", "Foto pemandangan", "Ujaran kebencian/SARA", "Resep masakan"], correctAnswer: ["Data pribadi (KTP/KK)", "Ujaran kebencian/SARA"] },
  { id: 15, type: QuestionType.COMPLEX_CHOICE, question: "Cara menjaga keamanan akun (Pilih 2):", options: ["Gunakan 2FA (Two-Factor Auth)", "Password tanggal lahir", "Ganti password berkala", "Share password ke pacar"], correctAnswer: ["Gunakan 2FA (Two-Factor Auth)", "Ganti password berkala"] },

  // 16-20: Benar / Salah
  { id: 16, type: QuestionType.TRUE_FALSE, question: "Menghapus foto di Instagram berarti foto itu hilang selamanya dari internet.", correctAnswer: false },
  { id: 17, type: QuestionType.TRUE_FALSE, question: "Doxing adalah tindakan menyebarkan data pribadi orang lain tanpa izin.", correctAnswer: true },
  { id: 18, type: QuestionType.TRUE_FALSE, question: "Media sosial tidak berpengaruh terhadap kesehatan mental remaja.", correctAnswer: false },
  { id: 19, type: QuestionType.TRUE_FALSE, question: "Algoritma medsos dirancang untuk membuat kita terus scroll.", correctAnswer: true },
  { id: 20, type: QuestionType.TRUE_FALSE, question: "Anonimitas di internet membebaskan kita untuk berkata kasar.", correctAnswer: false },

  // 21-25: Menjodohkan (Matching)
  { id: 21, type: QuestionType.MATCHING, question: "Jodohkan istilah dengan artinya", matches: [{ left: "Hoax", right: "Berita Palsu" }, { left: "Trending", right: "Sedang Populer" }, { left: "Influencer", right: "Pemengaruh" }] },
  { id: 22, type: QuestionType.MATCHING, question: "Jodohkan Logo dengan Nama", matches: [{ left: "Burung Biru (Lama)", right: "Twitter" }, { left: "Kamera Warna-warni", right: "Instagram" }, { left: "Huruf f Biru", right: "Facebook" }] },
  { id: 23, type: QuestionType.MATCHING, question: "Jodohkan Dampak dengan Jenis", matches: [{ left: "Insomnia", right: "Dampak Fisik" }, { left: "Depresi", right: "Dampak Mental" }, { left: "Cybercrime", right: "Dampak Hukum" }] },
  { id: 24, type: QuestionType.MATCHING, question: "Jodohkan Fitur dengan Fungsi", matches: [{ left: "Story", right: "Update 24 Jam" }, { left: "Feed", right: "Galeri Permanen" }, { left: "DM", right: "Pesan Pribadi" }] },
  { id: 25, type: QuestionType.MATCHING, question: "Jodohkan Etika dengan Tindakan", matches: [{ left: "Sopan", right: "Tidak berkata kasar" }, { left: "Jujur", right: "Tidak menyebar hoax" }, { left: "Menghargai", right: "Izin sebelum repost" }] },

  // 26-30: Studi Kasus
  { id: 26, type: QuestionType.CASE_STUDY, question: "Kasus: Ani merasa sedih karena postingannya sedikit yang like dibandingkan Temannya. Apa yang terjadi pada Ani?", caseText: "Ani terus membandingkan dirinya.", options: ["Social Comparison", "Self Love", "Digital Detox", "Branding"], correctAnswer: "Social Comparison" },
  { id: 27, type: QuestionType.CASE_STUDY, question: "Kasus: Budi menerima link hadiah HP gratis di WA. Apa yang harus Budi lakukan?", caseText: "Link mencurigakan dari nomor asing.", options: ["Klik linknya", "Abaikan dan blokir", "Teruskan ke teman", "Isi data diri"], correctAnswer: "Abaikan dan blokir" },
  { id: 28, type: QuestionType.CASE_STUDY, question: "Kasus: Seseorang berkomentar rasis di postinganmu. Tindakan terbaik?", caseText: "Komentar memancing emosi.", options: ["Balas dengan kasar", "Report dan Block", "Ajak berkelahi", "Hapus akun sendiri"], correctAnswer: "Report dan Block" },
  { id: 29, type: QuestionType.CASE_STUDY, question: "Kasus: Dina ingin puasa medsos. Strategi terbaik?", caseText: "Merasa overwhelmed dengan notifikasi.", options: ["Matikan notifikasi/Uninstall sementara", "Beli HP baru", "Marah pada teman", "Posting status pamit"], correctAnswer: "Matikan notifikasi/Uninstall sementara" },
  { id: 30, type: QuestionType.CASE_STUDY, question: "Kasus: Foto aib teman tersebar. Apa peranmu sebagai 'Bystander' yang baik?", caseText: "Melihat konten bullying.", options: ["Ikut menyebarkan", "Menertawakan", "Melaporkan konten & support korban", "Diam saja"], correctAnswer: "Melaporkan konten & support korban" }
];