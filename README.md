# Bekal Juara

Website belajar gratis BCC (Business Case Competition) dan BPC (Business Plan Competition) untuk mahasiswa dan pelajar. Tugas Besar Agama Islam ITB, non-komersial. Tanpa akun, iklan, dan pelacakan.

- [Mengisi materi lewat editor](#mengisi-materi-lewat-editor) (tanpa coding)
- [Mengisi materi lewat file](#mengisi-materi-lewat-file)
- [Mengganti pengaturan situs](#mengganti-pengaturan-situs)
- [Menerbitkan situs](#menerbitkan-situs)
- [Mengelola admin](#mengelola-admin)
- [Menjalankan di laptop](#menjalankan-di-laptop)

## Mengisi materi lewat editor

Susunannya: **Materi** (4 buah) berisi **Modul** (sekitar 5 per materi). Tiap modul punya satu PDF di Google Drive, dan tiap materi punya satu video YouTube.

> Di dalam kode, Materi disimpan di `src/content/modul` dan Modul di `src/content/pelajaran`.

Cara termudah untuk tim: buka halaman **Admin materi** di footer situs, lalu klik **Masuk ke editor** (atau ikon pensil di samping judulnya).

1. Pertama kali: buka undangan di email. Berikutnya cukup tulis emailmu dan masukkan kode yang dikirim.
2. **PDF modul:** pilih modulnya, tempel link di **Link PDF Google Drive**, lalu simpan.
3. **Video materi:** pilih materinya, tempel link di **Link video pembahasan**, lalu simpan. Video unlisted bisa dipakai.
4. Situs diperbarui otomatis beberapa menit kemudian.

Tulisan tambahan dan **Blok tambahan** (gambar, video, file unduhan, kotak tips, kotak BPC) boleh dikosongkan.

Modul yang sudah punya link PDF otomatis tampil, walau statusnya masih Belum diisi.

| Status | Yang dilihat pengunjung |
| --- | --- |
| Belum diisi (`kosong`) | "Segera hadir" |
| Review (`review`) | Materi tampil dengan label draf |
| Terbit (`terbit`) | Materi tampil penuh |

Hal yang sering terlewat:

- **PDF Google Drive** harus dibagikan ke "Siapa saja yang memiliki link".
- **Gambar** sebaiknya WebP/JPG di bawah 500 KB, dan teks alternatifnya wajib diisi.
- **Quiz**: satu quiz per modul, tiap soal punya minimal 2 pilihan dan tepat 1 yang benar.
- **Menambah modul**: buat modulnya dulu, baru pelajaran dan quiznya. Nama file modul jangan diganti, karena dipakai pelajaran dan quiz.
- Repo ini publik, jadi draf juga bisa dibaca orang. Jangan menaruh data pribadi.
- Jangan menulis ayat, hadis, atau dalil tanpa sumber yang sudah diverifikasi.

Kalau satu file salah isi, file itu dilewati dan situs tetap terbit. Penyebabnya tertulis di tab **Actions** GitHub, di langkah build, diawali `[konten]`.

## Mengisi materi lewat file

Semua materi ada di `src/content`, bisa juga diedit langsung di github.com. Nama file menjadi alamat halaman, jadi pakai huruf kecil dan tanda hubung.

**Modul**, `src/content/modul/nama-modul.md`

```md
---
judul: "Judul modul"
ringkas: "Satu kalimat"
cabang: "Teks pendek di beranda"
urutan: 5
tujuan:
  - "Hal yang bisa dilakukan setelah belajar"
penyusun:
  - nama: "Nama"
    peran: "Peran"
faq: []
---

Deskripsi modul.
```

**Pelajaran**, `src/content/pelajaran/nama-pelajaran.md`

```md
---
judul: "Judul pelajaran"
modul: nama-modul.md
urutan: 1
menit: 10
status: review
penulis: "Nama"
blok:
  - jenis: video
    judul: "Judul video"
    link: "https://www.youtube.com/watch?v=..."
  - jenis: pdf_drive
    judul: "Judul dokumen"
    link: "https://drive.google.com/file/d/.../view"
  - jenis: gambar
    gambar: /media/gambar/nama.webp
    alt: "Penjelasan gambar"
  - jenis: file
    judul: "Template"
    file: /media/file/nama.pdf
  - jenis: tips
    isi: "Isi tips"
  - jenis: bpc
    isi: "Isi kotak BPC"
---

<!-- REVIEW -->

Isi pelajaran dalam Markdown.
```

Komentar `<!-- REVIEW -->` tidak tampil di situs, tetapi bisa hilang saat file disimpan dari editor. Penanda utamanya adalah `status`.

**Quiz**, `src/content/quiz/nama-quiz.json`

```json
{
  "modul": "nama-modul.md",
  "judul": "Quiz Modul 5",
  "status": "review",
  "soal": [
    {
      "pertanyaan": "Pertanyaan?",
      "pilihan": [
        { "teks": "Pilihan A", "benar": false },
        { "teks": "Pilihan B", "benar": true }
      ],
      "penjelasan": "Kenapa B benar."
    }
  ]
}
```

Gambar disimpan di `public/media/gambar`, file unduhan di `public/media/file`.

## Mengganti pengaturan situs

- **Nama, tagline, tim, mentor, kontak, FAQ, section nilai:** editor bagian **Pengaturan situs**, atau `src/content/situs.json`. Dibaca lewat `src/config.ts`.
- **Alamat situs dan repo:** `src/config.ts`. Biarkan kosong bila terbit lewat GitHub, karena terisi otomatis.
- **Warna dan huruf:** bagian `@theme` di `src/index.css`.
- **Gambar pratinjau link:** `public/og-image.png` (1200 x 630).
- **Formulir editor:** `.pages.yml`.

## Menerbitkan situs

### GitHub Pages (dipakai proyek ini)

1. Buat repo **publik** di GitHub, lalu push proyek ini ke cabang `main`.
2. Buka **Settings > Pages**, dan pada **Source** pilih **GitHub Actions**.
3. Buka tab **Actions**, pilih **Terbitkan situs**, lalu **Run workflow** bila belum berjalan.
4. Alamat situs: `https://USERNAME.github.io/NAMA-REPO/`

Setelah itu, setiap perubahan di `main` terbit otomatis.

### Netlify atau Vercel (alternatif)

Hubungkan repo, dengan build command `npm run build` dan folder hasil `dist`. Isi environment variable berikut:

| Nama | Contoh |
| --- | --- |
| `SITE_URL` | `https://bekal-juara.netlify.app` |
| `VITE_REPO` | `username/bekal-juara` |
| `VITE_CABANG` | `main` |

Periksa batas paket gratisnya, karena setiap simpanan dari editor memicu satu deploy.

## Mengelola admin

Hanya pemilik repo yang bisa melakukan ini.

1. Buka https://app.pagescms.org dan masuk dengan akun GitHub pemilik repo.
2. Pasang GitHub App Pages CMS, dan beri akses **hanya ke repo ini**.
3. Buka repo, pilih **Collaborators**, lalu undang teman lewat email. Mereka tidak perlu akun GitHub.
4. Untuk mencabut akses, hapus email dari daftar yang sama.

| | Pemilik | Admin materi |
| --- | --- | --- |
| Edit materi, quiz, pengaturan situs | Ya | Ya |
| Upload gambar dan file | Ya | Ya |
| Undang atau hapus admin | Ya | Tidak |
| Ubah kode dan formulir editor | Ya | Tidak |

Semua perubahan tercatat di riwayat commit GitHub dan bisa dikembalikan. Email admin tidak ikut dicatat, karena repo ini publik.

## Menjalankan di laptop

Butuh Node.js 22.12 atau lebih baru.

```bash
npm install
npm run dev
```

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan situs di laptop |
| `npm run build` | Memeriksa tipe dan membuat hasil akhir di `dist` |
| `npm run lint` | Memeriksa kode |
| `npm run preview` | Melihat hasil build |

Sebelum mengedit di laptop, jalankan `git pull` supaya perubahan dari editor ikut terambil.
