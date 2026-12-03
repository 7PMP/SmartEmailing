<div align="center">

<img src="assets/img/favicon.svg" width="72" alt="Logo Smart Emailing">

# Smart Emailing

**Pelatihan interaktif menulis email lamaran kerja yang rapi, sopan, dan profesional untuk fresh graduate.**

Media pembelajaran berbasis web · Kelompok 7

[![Web online](https://img.shields.io/badge/web-online-7a1f2e?style=flat-square&logo=githubpages&logoColor=white)](https://7pmp.github.io/SmartEmailing/)
[![Rilis](https://img.shields.io/github/v/release/7PMP/SmartEmailing?style=flat-square&color=e2b04a&label=rilis)](https://github.com/7PMP/SmartEmailing/releases/latest)
![SCORM 1.2](https://img.shields.io/badge/SCORM-1.2-3b1119?style=flat-square)
![Offline](https://img.shields.io/badge/offline-siap-2f6f4e?style=flat-square)
![Bahasa](https://img.shields.io/badge/bahasa-Indonesia-c9952e?style=flat-square)
![Tanpa framework](https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-tanpa%20framework-5c1522?style=flat-square)

**[Buka web](https://7pmp.github.io/SmartEmailing/)** · **[Versi Pertemuan 12](https://7pmp.github.io/SmartEmailing/versi/pertemuan-12/)** · **[Unduh rilis terbaru](https://github.com/7PMP/SmartEmailing/releases/latest)** · [Versi offline](dist/SmartEmailing_Tim7_offline.html) · [Paket SCORM](dist/SmartEmailing_Tim7_SCORM.zip)

![Beranda Smart Emailing](docs/screenshots/01-beranda.png)

</div>

## Sekilas

Banyak lamaran kerja tidak dibalas bukan karena pelamarnya kurang mampu, tapi karena emailnya berantakan: subject tidak jelas, bahasa terlalu santai, lampiran lupa disebutkan, atau dikirim tengah malam. **Smart Emailing** mengajarkan cara menulis email lamaran yang benar lewat rangkaian bagian singkat. Setiap bagian punya penjelasan singkat dan aktivitas yang langsung bisa dicoba.

| | |
|---|---|
| **Sasaran** | Fresh graduate yang sedang bersiap melamar kerja |
| **Tujuan** | Peserta mampu merancang email lamaran kerja yang efektif, sesuai susunan dan etika komunikasi profesional |
| **Isi** | 3 materi · 10 bagian materi · 15 soal latihan pilihan ganda · 4 soal evaluasi akhir · rangkuman, ulasan materi, dan sertifikat |
| **Akses** | Online, offline (satu file HTML), atau di LMS (SCORM 1.2) tanpa internet dan tanpa akun |

## Alur belajar

```
Mulai → Pengantar
      → Materi 1: Dasar Komunikasi lewat Email      
      → Materi 2: Menulis Email Lamaran Kerja       
      → Materi 3: Etika Berkirim Email              
      → Latihan Soal (15 PG, 3 latihan materi)
      → Awal Evaluasi: materi selesai + latihan ≥ 70%?
      → Evaluasi Akhir → Nilai ≥ 75? → Ya: Penutup
                                       → Tidak: Pelajari Ulang materi atau Coba Evaluasi Lagi
```


## Isi di dalam web

### Menu samping, tombol kanan atas, dan halaman Lainnya
Semua halaman punya menu samping berwarna marun dengan **ikon piksel buatan sendiri**. Paling atas grup **Panduan** (Petunjuk, Tujuan belajar, Peta konsep, Glosarium), supaya mudah dibuka saat butuh bantuan, lalu Beranda, Katalog, Materi, Latihan, Evaluasi, dan grup **Lainnya** (Progres belajar, Tentang & tim). Kedua grup bisa dibuka-tutup. Menu bisa diciutkan jadi ikon saja, dan di HP jadi laci yang dibuka dengan tombol ☰.

Di kanan atas ada tombol efek suara, lingkaran **progres** (klik untuk ringkasan), dan ikon gerigi **Pengaturan**. Ikon **?** kecil di pojok kanan bawah membuka halaman **FAQ**.

- **Progres belajar** (`#/progres`): rute pos berisi 5 perangko level dengan pesawat kertas di posisimu, tugas minggu ini, koleksi 10 segel lilin (segel yang sudah didapat dan 3 target berikutnya tampil, sisanya dilipat; klik untuk melihat syarat dan progresnya), asal XP, dan sertifikat. Semua dihitung dari data asli.
- **Pengaturan** (`#/pengaturan`, ikon gerigi di kanan atas): efek suara, menu ringkas, kurangi animasi, dan satu-satunya tombol **Reset progres**. Sebelum direset muncul dialog konfirmasi (bisa dibatalkan dengan *Batal*, *Esc*, atau klik di luar dialog). Bagian selesai, jawaban, nilai, XP, lencana, dan riwayat belajar kembali ke awal; nama dan pengaturan tampilan tetap disimpan. Kalau browser menolak menyimpan (misalnya mode privat), progres tidak diubah dan muncul pesan gagal.
- **FAQ** (`#/faq`, ikon ? di kanan bawah): tanya-jawab per kategori.
- **Tentang & tim** (`#/tentang`): judul proyek, angka isi pelatihan, **tim pengembang** (4 anggota dengan bingkai foto), **versi produk**, tujuan umum, format interaksi, metode, dan teknologi.

![Progres belajar](docs/screenshots/22-progres.png)

![Dialog konfirmasi reset progres](docs/screenshots/28-reset-dialog.png)

### 1. Beranda dan katalog materi

![Isi nama sebelum mulai belajar](docs/screenshots/24-isi-nama.png)

Saat pertama dibuka, Beranda meminta **nama** peserta. Materi, latihan, dan evaluasi baru bisa dibuka setelah nama diisi. Nama ini dipakai untuk sapaan dan sertifikat, dan bisa diganti lewat ikon pensil di samping sapaan.

Setelah itu Beranda menampilkan sapaan sesuai jam perangkat (**Selamat pagi/siang/sore/malam, [Nama]**), judul besar **SMART EMAILING**, tombol **Lanjut belajar** yang langsung membuka bagian terakhir, dan tumpukan kartu Materi 1–3 yang bisa digeser, lengkap dengan progres dan bagian berikutnya. Halaman **Materi** menampilkan ketiga materi beserta bagiannya. Bagian yang sudah selesai diberi tanda centang, dan bagian yang masih terkunci diberi gembok.

![Katalog materi](docs/screenshots/02-materi.png)

### 2. Halaman belajar
Setiap bagian ditampilkan seperti email masuk, dengan progress bar posisi belajar di bagian atas. Isi setiap halaman belajar:
- **Tujuan** bagian tersebut dalam bentuk catatan tempel
- **Materi** yang dibaca per kartu (Bagian 1, 2, …)
- **Aktivitas**, yang terkunci sampai semua kartu materi di atasnya dibuka. Setelah kartu terakhir, tombol **Kerjakan aktivitas** membawa ke aktivitasnya. Kuncinya dicek di logika halaman dan tersimpan di progres, jadi tetap berlaku setelah reload. Pengecualian: bagian *Kesalahan yang Sering Terjadi* sengaja membuka penjelasannya setelah aktivitas, supaya jawabannya tidak bocor.
- Tombol *Lanjut* baru aktif setelah kartu dibaca dan aktivitasnya selesai.

| Halaman bagian | Aktivitas terkunci sampai kartu materi dibuka |
|---|---|
| ![Halaman bagian](docs/screenshots/03-bagian.png) | ![Aktivitas terkunci](docs/screenshots/29-aktivitas-terkunci.png) |

### 3. Aktivitas di setiap bagian
Setiap bagian memakai jenis aktivitas yang berbeda, dan semua jawaban tersimpan otomatis.

| Seret & letakkan | Temukan kesalahan |
|---|---|
| ![Aktivitas seret dan letakkan](docs/screenshots/04-aktivitas.png) | ![Aktivitas temukan kesalahan](docs/screenshots/05-temukan-kesalahan.png) |

| Bagian | Aktivitas |
|---|---|
| Selamat Datang | Pengantar: contoh email sebelum dan sesudah + peta materi |
| Kegunaan Email di Dunia Kerja | Klik informasi |
| Bagian-Bagian Email | Seret & letakkan |
| Subject, Salam Pembuka, dan Penutup | Studi kasus + kuis |
| Susunan Email Lamaran Kerja | Klik bagian email |
| Memperkenalkan Diri dan Mengirim CV | Simulasi menulis email |
| Kesalahan yang Sering Terjadi | Temukan 6 kesalahan |
| Praktik Menulis Email Lamaran | Form + daftar periksa + contoh jawaban |
| CC, BCC, dan Waktu Mengirim | Animasi + atur jam + kuis |
| Follow-up ke HR | Pilih langkahmu |
| Bahasa yang Formal dan Sopan | Pilih kalimat yang tepat |

### 4. Latihan soal
15 soal pilihan ganda dari storyboard dibagi jadi **Latihan Materi 1, 2, dan 3** (5 soal per materi). Halaman **Latihan** (`#/latihan`) menampilkan kartu ketiga latihan dengan status *Belum mulai / Sedang dikerjakan / Selesai*, nilai terakhir, dan progres.

- **Layar kuis** memakai seluruh layar: satu soal per tampilan, progress bar, navigator nomor soal (sudah dijawab, belum dijawab, sedang aktif), Sebelumnya/Berikutnya (juga tombol panah ← →), dan **Selesai**. Tidak ada tombol Jawab: begitu satu opsi diklik, jawabannya langsung dicek dan muncul **Benar** atau **Belum tepat** beserta pembahasan dan tautan ke bagian materi terkait. Jawaban langsung terkunci, jadi satu soal hanya dinilai sekali.
- **Layar hasil:** nilai, jumlah benar/salah, persentase, waktu pengerjaan, status *Capaian terpenuhi* (≥ 70%), dan tombol Review jawaban, Ulangi, dan Daftar latihan.
- **Review jawaban:** jawabanmu, jawaban yang tepat, dan pembahasan setiap soal dari percobaan terakhir.
- Jawaban, nilai, riwayat percobaan, dan posisi soal tersimpan, jadi aman walau halaman di-refresh. Syarat evaluasi tetap minimal 11 dari 15 benar.

| Daftar latihan | Layar kuis | Hasil |
|---|---|---|
| ![Daftar latihan](docs/screenshots/19-daftar-latihan.png) | ![Kuis](docs/screenshots/20-kuis.png) | ![Hasil latihan](docs/screenshots/21-hasil-latihan.png) |

### 5. Ulasan materi
Setelah semua bagian sebuah materi selesai, kartu materi itu di Beranda menampilkan tombol **Tulis ulasan**. Peserta bisa mengetik ulasan (maksimal 300 karakter), melihat ulasan yang sudah ditulisnya, dan menghapusnya. Karena web ini statis tanpa server, ulasan disimpan di browser peserta; di bawahnya ada contoh ulasan yang ditandai jelas sebagai contoh.

![Ulasan materi](docs/screenshots/16-ulasan.png)

### 6. Awal evaluasi dan evaluasi akhir
- **Awal Evaluasi** adalah pos pemeriksaan: panel besar "Cek syarat evaluasi" (berubah jadi "Syarat evaluasi terpenuhi") dengan cincin x/2 syarat, lalu 2 kartu syarat bernomor (materi selesai, latihan minimal **11 dari 15 benar**) dengan progress bar dan tombol **Kerjakan** ke bagian yang kurang. Tombol **Mulai evaluasi** baru menyala setelah keduanya terpenuhi.
- **Evaluasi Akhir** berjalan dalam mode ujian layar penuh (menu samping disembunyikan). Sebelum soal pertama ada layar **Aturan main** berisi 4 kartu.
- Ada **4 soal** dengan 4 bentuk interaksi yang berbeda dan tidak ada yang berupa pilihan ganda, jadi tidak mengulang soal maupun cara menjawab di Latihan: seret & letakkan bagian email, pasangkan bagian email lamaran dengan fungsinya, tandai kesalahan, dan urutkan langkah follow-up. Setiap soal punya kotak **Cara menjawab**.
- Tidak ada tanda benar/salah. Tombol **Simpan jawaban** memunculkan dialog konfirmasi dulu (bisa dibatalkan dengan *Cek lagi* atau *Esc*), karena jawaban yang sudah disimpan tidak bisa diubah.
- Layar hasil hanya menampilkan nilai dan status **Lulus** atau **Belum lulus** (batas **75**), dengan langkah berikutnya: Penutup dan Sertifikat, atau Pelajari ulang dan Coba lagi.

![Awal evaluasi](docs/screenshots/17-awal-evaluasi.png)

| Mengerjakan evaluasi | Hasil evaluasi |
|---|---|
| ![Soal evaluasi](docs/screenshots/07-evaluasi.png) | ![Hasil evaluasi](docs/screenshots/08-hasil-evaluasi.png) |

### Panduan
Empat halaman Panduan memakai kepala halaman yang sama dan tombol Sebelumnya/Berikutnya di bawah:
- **Petunjuk:** 4 langkah memakai web, dan **cara berinteraksi** yang bisa dicoba langsung (Normal, Hover, Hit, Swipe, Seret & letakkan, Show).
- **Tujuan belajar:** tujuan umum, 7 tujuan khusus, dan tujuan tiap bagian yang dikelompokkan per materi.
- **Peta konsep:** peta konsep hierarkis dengan kata penghubung (*terdiri atas, membahas, diterapkan di, diuji melalui*) dan hubungan silang antarmateri. Arahkan kursor atau klik sebuah konsep untuk menyorot jalurnya; panel di bawahnya menampilkan status, penjelasan, dan tombol **Buka bagian**. Status mengikuti progres peserta (selesai, berikutnya, terkunci). Di HP peta berubah jadi susunan vertikal.
- **Glosarium:** pencarian dan indeks A–Z.

![Panduan](docs/screenshots/23-panduan.png)

![Peta konsep](docs/screenshots/10-peta-konsep.png)

### 7. Penutup
Terbuka setelah peserta lulus evaluasi. Isinya rangkuman satu halaman yang bisa disimpan sebagai PDF, ditambah formulir masukan (rating bintang dan saran).

![Rangkuman penutup](docs/screenshots/09-penutup.png)

### 8. Tampilan di HP
Di HP, semua halaman tampil layar penuh dan menu dibuka lewat tombol ☰. Seret & letakkan diganti dengan *ketuk kartu, lalu ketuk slotnya*.

<p align="center">
  <img src="docs/screenshots/11-hp-beranda.png" width="260" alt="Beranda di HP">
  &nbsp;&nbsp;
  <img src="docs/screenshots/12-hp-bagian.png" width="260" alt="Bagian di HP">
</p>

### 9. Materi terbuka berurutan
Setiap bagian baru terbuka setelah bagian sebelumnya selesai, termasuk latihan soal. Selesai artinya **semua kartu materinya sudah dibaca** dan **aktivitasnya sudah dikerjakan**. Kartu yang sudah dibaca diberi tanda centang, dan tombol *Lanjut* menjelaskan apa yang masih kurang. Bagian yang belum terbuka ditandai gembok di halaman Katalog.

![Bagian terkunci](docs/screenshots/15-bagian-terkunci.png)

### 10. Gamifikasi: skor, level, segel, dan reward

![Sertifikat](docs/screenshots/14-sertifikat.png)
| Unsur | Isinya |
|---|---|
| **Skor (XP)** | Pengantar 20 · setiap bagian materi 50 · setiap soal latihan benar 20 · bonus combo latihan 10 × combo terbaik · nilai evaluasi × 3 · bonus lulus 100 · penutup 30 (maksimal 1.400 XP) |
| **Level** | 1 Pemula → 2 Pengirim Rapi (200) → 3 Penulis Lamaran (500) → 4 Komunikator Sopan (900) → 5 Email Profesional (1.300), ditampilkan sebagai rute pos dengan perangko |
| **10 segel** | Langkah Pertama, Paham Dasar Email, Siap Melamar, Beretika, Capaian Terpenuhi, Latihan Sempurna, Tak Terbendung (combo 5×), Lulus Evaluasi, Nilai Sempurna, Memberi Masukan |
| **Mingguan** | Tugas minggu ini: 2 bagian, 1 latihan, dan belajar di 3 hari berbeda (dihitung dari riwayat aktivitas) |
| **Reward** | Kartu "Lencana baru" dan "Naik level", konfeti saat lulus evaluasi, combo saat latihan, dan **sertifikat** bernama peserta setelah lulus evaluasi |

## Fitur lain
- **Satu sumber data** di localStorage (`smart-emailing:v2`) untuk Beranda, Latihan, Progres, dan Evaluasi; data lama tetap terbaca. Setiap versi beku memakai kuncinya sendiri (`smart-emailing:v2@<slug>`).
- **Progres tersimpan otomatis** di browser: bagian selesai, kartu yang sudah dibaca, jawaban setiap aktivitas, latihan, evaluasi, skor, dan lencana. Pindah halaman tidak menghapus apa pun.
- **Cincin progres dan badge** di navbar: persentase belajar, jumlah soal latihan yang belum dikerjakan, dan status evaluasi.
- **Dialog konfirmasi** di dalam web (bukan pop-up browser) untuk tindakan yang tidak bisa dibatalkan: reset progres, ulangi latihan, selesaikan latihan, dan simpan jawaban evaluasi. Bisa dipakai dengan keyboard (Tab, Enter, Esc).
- **Animasi**: geser antar-bagian, tirai saat masuk evaluasi akhir, dan naik halus untuk halaman lain. Ikon bergerak saat diklik, efek suara klik dan benar/salah (bisa dimatikan), dan konfeti hanya saat lulus evaluasi. Tidak ada animasi yang berulang terus, dan semua gerak mengikuti pengaturan "kurangi gerak" di perangkat.
- **Sistem desain**: Bricolage Grotesque untuk judul dan UI, DM Sans untuk isi, dan Anton hanya untuk logo, judul Beranda, serta angka nilai/level. Palet marun, krem, dan emas; radius 8/12/16/20 px; bayangan 3 tingkat; ikon garis dalam 5 ukuran (14–32 px) dan ikon piksel untuk navigasi.
- **Tanpa tautan luar**: semua aset ada di dalam web, jadi bisa dipakai tanpa internet.

## Teknologi
- **HTML, CSS, dan JavaScript murni** tanpa framework dan tanpa library luar, jadi ringan dan bisa berjalan offline.
- **Single Page Application** dengan router berbasis hash (`#/bagian/susunan-email`, `#/latihan`, `#/peta`, …).
- **localStorage** untuk menyimpan progres dan jawaban di perangkat peserta.
- **SCORM 1.2 API** untuk mengirim status dan nilai ke LMS.
- **Web Audio API** untuk efek suara dan **Web Animations API** untuk transisi halaman.
- **Build script Python** (`tools/build.py`) yang menggabungkan semua file menjadi satu HTML offline beserta paket ZIP dan SCORM.

## Cara memakai

| Cara | Langkah |
|---|---|
| **Online** | Buka https://7pmp.github.io/SmartEmailing/ |
| **Offline** | Unduh `dist/SmartEmailing_Tim7_offline.html`, lalu klik dua kali. Tidak butuh internet. |
| **LMS (Moodle, dll.)** | Unggah `dist/SmartEmailing_Tim7_SCORM.zip` sebagai aktivitas SCORM (*Add an activity → SCORM package*). Status belajar dan nilai evaluasi otomatis tercatat di LMS, dan peserta dinyatakan lulus bila nilainya ≥ 75. |
| **Folder web** | `dist/SmartEmailing_Tim7.zip` untuk aktivitas *Folder* / *IMS content*. |

## Versi produk
Setiap tahap pengumpulan punya alamat sendiri yang dibekukan. Alamat utama terus dikembangkan sampai versi final.

| Versi | Alamat |
|---|---|
| **Versi terbaru** (dikembangkan sampai final, 9 Desember 2026) | https://7pmp.github.io/SmartEmailing/ |
| **Pertemuan 12** (beku, 24 November 2026) | https://7pmp.github.io/SmartEmailing/versi/pertemuan-12/ |

Salinan beku menampilkan pita "Versi … · Lihat versi terbaru" di bawah layar dan menyimpan progres terpisah. Daftar semua versi ada di halaman **Tentang & tim → Versi produk**. Cara membekukan versi berikutnya: [docs/VERSI.md](docs/VERSI.md).

| Versi produk di halaman Tentang | Salinan beku Pertemuan 12 |
|---|---|
| ![Daftar versi produk](docs/screenshots/26-versi-produk.png) | ![Versi beku dengan pita label](docs/screenshots/27-versi-beku.png) |

## Tim pengembang
Kelompok 7

| Nama | NIM |
|---|---|
| Joice Aurel Syalom | 1101624061 |
| Khairun Nisa | 1101624018 |
| Nadya Theresia Silalahi | 1101624083 |
| Syahla Adfa Adinda | 1101624042 |

![Tim pengembang di halaman Tentang](docs/screenshots/25-tentang-tim.png)

## Untuk tim: cara update web
Setelah mengedit file, pilih salah satu cara:
1. Klik dua kali **`Update ke GitHub.command`** di Finder. Paket offline, ZIP, dan SCORM dibuat ulang, lalu diunggah.
2. Klik dua kali **`Sinkron Otomatis.command`** dan biarkan jendelanya terbuka. Setiap file yang disimpan otomatis diunggah 10 detik kemudian.
3. Lewat Terminal: `./tools/publish.sh "pesan perubahan"`.

GitHub Pages memperbarui web sekitar 1–2 menit setelah unggahan.

Repo ini sekarang ada di akun **7PMP** (sebelumnya `syahladfa`). Anggota tim yang masih punya salinan lama perlu mengganti alamat remote sekali saja:

```bash
git remote set-url origin https://github.com/7PMP/SmartEmailing.git
```

Sebelum mengunggah perubahan besar, jalankan tesnya (butuh Node 22+ dan Google Chrome): `python3 -m http.server 5179` di folder ini, lalu `node tools/tes-revisi.mjs` dan `node tools/tes-versi.mjs`.

<details>
<summary><b>Struktur folder</b></summary>

```
SmartEmailing_Tim7/
├── index.html          ← halaman utama (dipakai GitHub Pages)
├── css/styles.css      ← tampilan (marun · krem · emas)
├── js/app.js           ← isi materi, bagian belajar, aktivitas, latihan, evaluasi
├── assets/img/         ← logo dan favicon
├── assets/tim/         ← foto anggota tim (potret 4:5)
├── docs/screenshots/   ← foto tampilan untuk README ini
├── docs/VERSI.md       ← cara kerja dan langkah membekukan versi produk
├── docs/social-preview.png ← gambar pratinjau repo (1280×640)
├── tools/build.py      ← membuat paket offline, ZIP, dan SCORM di dist/
├── tools/publish.sh    ← build + commit + unggah ke GitHub
├── tools/autosync.py   ← unggah otomatis setiap file disimpan
├── tools/bekukan-versi.sh ← bekukan versi ke versi/<slug>/ (lihat docs/VERSI.md)
├── tools/tes-versi.mjs ← tes fitur versi produk
├── tools/tes-revisi.mjs ← tes revisi ahli media dan regresi semua halaman (61 tes)
├── versi/<slug>/       ← salinan beku tiap tahap pengumpulan (jangan diedit)
├── Update ke GitHub.command / Sinkron Otomatis.command ← klik dua kali di Finder
├── CHECKLIST_AUDIT_INTERNAL.md
└── dist/               ← paket siap kirim (offline .html, .zip, SCORM .zip)
```
</details>

## Riwayat versi
Lihat halaman [Releases](https://github.com/7PMP/SmartEmailing/releases) untuk catatan setiap versi dan file unduhannya.

---
<div align="center"><sub>Smart Emailing · Kelompok 7 · Seluruh materi disusun dari dokumen desain tim.</sub></div>
