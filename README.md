# DOLAN PTI — Mobile-first React + TypeScript

Prototype aplikasi edukasi bergaya game untuk siswa Pendidikan Teknologi Informasi.

## Alur halaman
1. Splash screen muncul pertama kali saat aplikasi dibuka.
2. Setelah sekitar 2 detik, aplikasi berpindah ke halaman Selamat Datang.
3. Pengguna menekan tombol **Mulai Petualangan** untuk masuk ke Beranda.
4. Di Beranda tersedia profil, level/XP, misi belajar, menu fitur, topik hari ini, dan navigasi bawah.

## Struktur folder
```text
DOLAN_PTI_Mobile_Final/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── SplashScreen.tsx
│   │   ├── WelcomeScreen.tsx
│   │   ├── Dashboard.tsx
│   │   └── Toast.tsx
│   ├── data/
│   │   └── menuData.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Cara menjalankan di VS Code
1. Ekstrak ZIP.
2. Buka folder `DOLAN_PTI_Mobile_Final` di VS Code.
3. Pilih **Terminal → New Terminal**.
4. Jalankan `npm install`.
5. Setelah selesai, jalankan `npm run dev`.
6. Buka alamat lokal yang muncul di terminal (umumnya `http://localhost:5173`).

## Catatan
- Dibuat dengan React, TypeScript, Vite, dan CSS.
- Desain mengutamakan layar HP dan tetap menyesuaikan tablet/desktop.
- Tombol menu memiliki interaksi contoh berupa pesan notifikasi.
- Belum menggunakan backend, database, autentikasi, atau penyimpanan XP.
- Font Nunito diambil dari Google Fonts sehingga memerlukan koneksi internet.
