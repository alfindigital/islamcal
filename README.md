# IslamCal: Alat Hitung untuk Muslim Indonesia

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Kumpulan kalkulator ibadah dan keuangan Islam dalam satu aplikasi web, untuk Muslim yang ingin menghitung zakat, waris, biaya haji, qurban, dan aqiqah tanpa daftar akun.

[Buka IslamCal](https://islamcal.pages.dev/) | [Biaya haji](https://islamcal.pages.dev/biaya-haji) | [Tabungan haji](https://islamcal.pages.dev/tabungan-haji)

> Semua hasil adalah estimasi. Untuk kepastian hukum syar'i, tanyakan ke ustadz atau lembaga berwenang.

## Akses tanpa internet

Buka situs dengan internet sampai berkas aplikasi selesai diunduh. Semua kalkulator dapat dibuka kembali dari browser yang sama. Jika data situs dibersihkan, buka lagi secara online. Untuk memakai pembaruan, tutup semua tab IslamCal lalu buka kembali.

## Yang bisa dilakukan

- Zakat: kalkulator zakat mal, penghasilan/profesi, emas, perak, perdagangan, pertanian, dan zakat fitrah, dengan riwayat hitungan.
- Waris (faraid): pembagian warisan Islam.
- Biaya haji: isi biaya per jemaah, jumlah jemaah dan total pembayaran. Sisa biaya menjadi target tabungan bulanan. Tarif dan imbal hasil tidak ditentukan aplikasi. Isian hilang saat halaman dimuat ulang.
- Qurban: biaya kambing dan sapi patungan; aqiqah: biaya kambing untuk bayi.
- Tasbih digital: penghitung dzikir dengan pengingat harian.
- Konverter tanggal Masehi ke Hijriyah dan hari besar.
- Kalkulasi jalan di browser. Data yang tersimpan (riwayat zakat, hitungan dzikir, pengaturan tema) ada di localStorage perangkatmu.

## Jalankan di komputer sendiri

```bash
git clone https://github.com/alfindigital/islamcal.git
cd islamcal
npm install
npm run dev
```

Perintah lain: `npm test`, `npm run lint`, `npm run build`.

## Teknologi

React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui.

## Lisensi

[MIT](LICENSE)
