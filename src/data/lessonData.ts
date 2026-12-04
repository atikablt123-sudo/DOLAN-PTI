export type Lesson = {
  title: string;
  category: string;
  duration: string;
  intro: string;
  sections: { heading: string; text: string; points?: string[] }[];
  practice: string;
};

export const lessons: Lesson[] = [
  {
    title: "Mengenal Algoritma", category: "Dasar Logika", duration: "10 menit",
    intro: "Algoritma adalah urutan langkah yang jelas dan masuk akal untuk menyelesaikan masalah. Kita memakai algoritma setiap hari, bahkan saat mengikuti resep atau petunjuk arah.",
    sections: [
      { heading: "Ciri algoritma yang baik", text: "Langkahnya tersusun berurutan, tidak membingungkan, dan menghasilkan tujuan yang diharapkan.", points: ["Memiliki awal dan akhir", "Setiap langkah jelas", "Bisa dilakukan dan diperiksa hasilnya"] },
      { heading: "Contoh: membuat teh", text: "Kegiatan sehari-hari bisa ditulis sebagai algoritma.", points: ["Mulai", "Siapkan gelas, teh, dan air panas", "Masukkan teh ke gelas", "Tuang air dan tunggu hingga warna berubah", "Tambahkan gula bila suka, lalu aduk", "Selesai"] },
      { heading: "Cara menuliskannya", text: "Algoritma dapat ditulis sebagai kalimat biasa (narasi), pseudocode yang mirip kode, atau flowchart yang memakai simbol dan panah." }
    ],
    practice: "Tuliskan langkah-langkah menyalakan komputer dari awal sampai siap digunakan. Pastikan tidak ada langkah yang terlewat."
  },
  {
    title: "Dasar Pemrograman", category: "Pemrograman", duration: "15 menit",
    intro: "Pemrograman adalah cara memberi instruksi kepada komputer menggunakan bahasa yang dipahami komputer. Program yang baik memecah tugas menjadi langkah kecil.",
    sections: [
      { heading: "Variabel", text: "Variabel adalah tempat bernama untuk menyimpan nilai yang dapat dipakai program.", points: ["nama = \"Dina\" menyimpan teks", "umur = 16 menyimpan bilangan", "Nama variabel sebaiknya mudah dimengerti"] },
      { heading: "Tipe data", text: "Tipe data menjelaskan jenis nilai yang disimpan.", points: ["Teks (string): \"Halo\"", "Bilangan bulat (integer): 12", "Bilangan desimal (float): 3.5", "Benar atau salah (boolean): True / False"] },
      { heading: "Operator dan keluaran", text: "Operator melakukan perhitungan atau perbandingan. Perintah keluaran menampilkan hasil kepada pengguna.", points: ["+ menjumlahkan angka", "== membandingkan dua nilai", "print() menampilkan teks atau nilai di Python"] },
      { heading: "Urutan, pilihan, dan pengulangan", text: "Program berjalan berurutan, dapat memilih tindakan dengan kondisi (if), dan mengulang langkah memakai perulangan (for/while)." }
    ],
    practice: "Tentukan variabel untuk nama dan jumlah buku yang kamu punya. Apa tipe data yang cocok untuk setiap nilai?"
  },
  {
    title: "Jelajah Jaringan Komputer", category: "Jaringan", duration: "12 menit",
    intro: "Jaringan komputer menghubungkan dua atau lebih perangkat agar dapat bertukar data dan berbagi layanan, seperti akses internet atau printer.",
    sections: [
      { heading: "Perangkat jaringan", text: "Beberapa perangkat membantu data sampai ke tujuan.", points: ["Router mengarahkan data antarjaringan dan biasanya membagikan koneksi Wi-Fi", "Switch menghubungkan perangkat dalam jaringan lokal", "Access point menyediakan sambungan Wi-Fi", "Modem menghubungkan jaringan rumah ke layanan penyedia internet"] },
      { heading: "LAN dan internet", text: "LAN menghubungkan perangkat di area terbatas, seperti rumah atau sekolah. Internet menghubungkan banyak jaringan di seluruh dunia." },
      { heading: "Bagaimana data berjalan?", text: "Data dipecah menjadi paket kecil. Paket melewati perangkat jaringan, lalu disusun kembali saat sampai ke perangkat tujuan. Alamat IP membantu mengenali tujuan tersebut." },
      { heading: "Gunakan jaringan dengan aman", text: "Jaga keamanan saat online.", points: ["Gunakan kata sandi Wi-Fi yang kuat", "Jangan membagikan kata sandi atau data pribadi kepada orang yang tidak dikenal", "Minta bantuan orang dewasa tepercaya jika menemukan hal yang membuat tidak nyaman"] }
    ],
    practice: "Di jaringan sekolah, perangkat apa yang mungkin menghubungkan komputer di lab? Jelaskan bagaimana komputer dapat memakai printer bersama."
  }
];
