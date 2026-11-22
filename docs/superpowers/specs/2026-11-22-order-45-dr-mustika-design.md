# Order 45 — dr. Mustika (dokter umum) — rancangan

Dibuat 22 Nov 2026. Template: Template 1 hijau + tombol "PDF" di header (Template 1 PDF). Port dev 3045.

## Dasar teknis
Situs memakai struktur Template 1 Perawat (Template 1 yang sudah digeneralisasi untuk profesi klinis) karena komponen apoteker pada Template 1 PDF
banyak berisi teks khusus farmasi. Tampilan situs sama dengan Template 1. Bagian PDF (`components/PrintDocument.tsx`, tombol di `Navbar.tsx`,
aturan `@media print` di `app/globals.css`, sisipan di `app/layout.tsx`) dari Template 1 PDF, ditulis ulang untuk data dr. Mustika (11 halaman A4 lanskap).

## Sumber data
CV `CV_dr. Mustika.pdf` (bahasa Inggris), 4 foto, 16 berkas sertifikat (PDF) di folder `Part of Portofolio`.

## Isi situs (semua dari CV/berkas)
- Hero/Tentang: nama "dr. Mustika"; ringkasan dari "Summary" CV (ID = terjemahan). Angka: 7+ tahun (2019 internsip sampai 2026), 5 tempat praktik, 16 sertifikat/penghargaan, 4 organisasi.
- Pendidikan (3): Profesi Dokter UMI 2016-2019, S.Ked. UMI 2013-2016, SMA Negeri 4 Makassar 2010-2013. Tanpa IPK (tidak ada di CV), tanpa foto.
- Pengalaman klinis (5): praktik mandiri 2022-sekarang; Puskesmas Taretta 2021-sekarang; Puskesmas Pattiro Mampu 2020-2021; Klinik Kimia Farma 2020-2021; internsip RSUD Siwa dan Puskesmas Maniangpajo 2019-2020.
- Organisasi (4, tanpa foto): IDI Cabang Bone, HMI Komisariat FK UMI, Forum Studi Islam Kedokteran UMI, ARTERI FK UMI.
- Kegiatan & Penghargaan (3): narasumber seminar perempuan & anak (Desa Ta'cipong), penghargaan COVID-19 IDI Sulsel-Bar (6 Nov 2021, 30 SKP), dokumentasi bersama rekan sejawat (Sep 2020, 2 foto).
- Sertifikat (16, carousel): 12 sertifikat Kemenkes/SKP 2024, 2 simposium 2022 (PINISI/CARMING; IDI Bone), 2 penghargaan.
- Keahlian: daftar keterampilan teknis dari CV dibagi 2 kartu; 9 kemampuan personal (tanpa deskripsi karangan); bahasa Indonesia (Native), English (Basic).
- Kontak: Am.mustika@gmail.com, 0852-1339-5268 (WhatsApp), Kabupaten Bone, Sulawesi Selatan. LinkedIn tidak ada di CV, jadi tidak dipasang.

## Buatan pembuat situs (diturunkan dari CV, tanpa fakta baru)
Judul "Teliti. Empatik. Berpusat pada Pasien.", kutipan, 4 karakter kerja, "bidang fokus", subjudul kartu, tag pengalaman, deskripsi dua kartu keahlian,
tagline hero dan kontak, terjemahan ID dari CV berbahasa Inggris. Frasa "terbuka untuk kerja sama" mengikuti konvensi template.

## Foto
- Hero/profil: IMG_8171 (potret asli 4000x6000), latar dipotong (rembg birefnet-portrait), tanpa Gemini (pencahayaan dan ketajaman sudah baik).
- IMG_6280 (lepas sambut PIDI, 15 Nov 2019) -> pengalaman internsip. DSC_2375 dan IMG_8420 (8-9 Sep 2020) -> galeri "Kegiatan bersama rekan sejawat" (belum jelas milik tempat kerja yang mana).
- 12 sertifikat Kemenkes: tempat dan tanggal lahir diburamkan. Sertifikat COVID dipotong tanda "Dipindai dengan CamScanner".

## Ketidaksesuaian dan hal yang perlu dikonfirmasi
Lihat laporan akhir (CV vs sertifikat, foto tanpa konteks, data pelatihan yang tidak ada bukti).
