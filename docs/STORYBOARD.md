# Storyboard — Ucapan Ulang Tahun ("Serta Mulia" – Sal Priadi)

- **Lokasi Proyek:** `D:\undangan\ulangtahun`
- **Format:** Portrait `9:16` (`1080×1920`, 60 fps) — tampil live interaktif di web (HP & desktop) + tombol **Download MP4** hasil render dari engine yang sama.
- **Audio:** `assets/audio/serta-mulia.mp3` (`00:02.5` – `01:44.0`, durasi efektif `~101.5 detik`, fade-out halus di akhir).
- **Skill / Prinsip Referensi:** `cinematic-camera` (satu kanvas dunia besar, `hold → move → hold`, anti-neon), `video-shotcraft` (1 gerak utama per beat, ruang napas di klimaks), `fframes-video` (timing dikunci ke frasa vokal, safe margin portrait `x: 8–92%`, `y: 12–78%`, angka tabular).

---

## 1. Arah Visual (Disesuaikan Mood Lagu)

Lagu *Serta Mulia* (Sal Priadi) bernuansa akustik hangat, jujur, romantis tapi penuh humor ringan. Karena itu arah visualnya adalah **Warm Analog Scrapbook / Editorial Letterpress** (bukan pixel atau neon):

- **Palet Warna (Anti-Neon):**
  - Kertas krem hangat (canvas): `#F6EFE2` & `#EFE4D0`
  - Tinta utama (teks): `#241B15` (espresso gelap, kontras tinggi)
  - Aksen hangat utama: `#C85A32` (terracotta)
  - Aksen doa / highlight: `#D49A2A` (emas madu)
  - Aksen lembut pendukung: `#5E7A66` (sage)
- **Tipografi (Maksimal 2 Keluarga):**
  - **Display Serif** (`Fraunces` / `Instrument Serif`) → judul, doa *"SERTA MULIA"*, *"DAMAI SENTOSA"*, dan kartu penutup.
  - **Sans + Tabular Mono** (`Plus Jakarta Sans` + `Space Mono`) → lirik jenaka, catatan tanggal, dan counter *"Milyar-milyar juta-juta"*.
- **Material & Tekstur:**
  - Foto dicetak sebagai polaroid/cetak analog dengan bingkai krem tipis, bayangan netral halus, dan tempelan washi tape / stempel tanggal kecil.

---

## 2. Alur Pengalaman Web (3 Tahap)

### Stage 0 — Pre-Show Interaktif (Awalan)
- **Tampilan:** Halaman kertas krem hangat dengan ilustrasi **Kotak Kado + Lilin Ulang Tahun Menyala** di tengah layar.
- **Interaksi:** Teks singkat *"Ada sesuatu buat [NAMA]. Tap lilin / buka kado untuk mulai."*
- **Aksi saat klik/tap:** Api lilin padam dengan asap tipis / pita kado terbuka (`0.8s`), langsung menyalakan audio `serta-mulia.mp3` (tanpa blokir autoplay browser) dan bertransisi mulus ke kanvas dunia Stage 1.

### Stage 1 — Video Utama (Continuous Camera, `0:02.5 – 1:44.0`)

Timestamp berikut diambil langsung dari `tools/lyrics_timestamps.json` (`faster-whisper` pada `serta-mulia.mp3`).

| Act | Waktu Lagu | Lirik | Gerak Kamera & Komposisi | Efek Teks | Slot Foto |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Act 1: Probabilitas** | `03.12 – 13.88s` | *Milyar-milyar juta-juta ratus-ratus sekian / Kemungkinan orang di dunia kamu dapatnya aku* | Mulai ketat di counter angka tabular (`0 → 8,100,000,000 → 1`), lalu pull-back & pan kanan (`expoOut`) ke polaroid pertama. | `Number Count-up` (tabular) + `Word Stagger` + `Marker Highlight` (`AKU`) | **Foto 1** (pembuka / senyum manis) |
| **Act 2: Self-Roast Kocak** | `13.88 – 24.78s` | *Tampang tak seberapa keren juga relatif / Tapi masalah funny, bolehlah skill itu diadu* | Kamera geser kanan dengan banking miring lembut (`-2° → +2.5°`), stamp badge kecil *"funny: 100/10"*. | `Split Reveal` (`TAMPANG TAK SEBERAPA`) + `Blur Bounce` (`FUNNY`) + `3D Extrude` lembut (`DIADU`) | **Foto 2 & 3** (ekspresi kocak / candid lucu) |
| **Act 3: Jujur & Hangat** | `24.78 – 41.78s` | *Penuh senang kan ya jalani ini bersamaku / Meski sering kelakuanku keras kepalaku ganggu* | Pan diagonal pelan ke bawah (`sineInOut`), gerak lebih tenang dan intim. Hold hangat di akhir baris. | `Fade Up` (`PENUH SENANG KAN YA`) + `Sine Wave` halus (`BERSAMAKU`) + `Marker Highlight` (`KERAS KEPALAKU`) | **Foto 4 & 5** (momen berdua / santai) |
| **Jeda Napas** | `41.78 – 46.18s` | *(Instrumental swell)* | Kamera meluncur mulus (`quintInOut`) melewati ornamen stempel tanggal ultah menuju babak doa. | Minimalis (stempel tanggal / usia) | — |
| **Act 4: Doa (Chorus 1)** | `46.18 – 59.78s` | *Serta mulia panjang umurnya / Damai sentosa kita bersama* | Klimaks tenang & megah: push-in lambat (`expoOut`) + **hold 2 detik** ruang napas, foto utama jadi centerpiece. | `Split Reveal` + `Tracking Expand` (`SERTA MULIA`) + `Liquid Fill` emas (`PANJANG UMURNYA`) + `Fade Up` (`DAMAI SENTOSA`) | **Foto 6** (foto terbaik / paling spesial) |
| **Act 5: Montase Kenangan (Chorus 2)** | `63.56 – 78.22s` | *Serta mulia panjang umurnya / Damai sentosa kita bersama* | Continuous glide (`cubicInOut`) menyusuri 3 polaroid berjajar di meja scrapbook, kamera tidak menutupi wajah. | `Outline Extrude` lembut + `Word Stagger` di tepi foto | **Foto 7, 8, 9** (kolase kenangan berurutan) |
| **Act 6: Callback** | `81.22 – 91.62s` | *Milyar-milyar juta-juta ratus-ratus sekian / Kemungkinan orang di dunia kamu dapatnya aku* | Transisi banking cepat-halus (`expoInOut` + zoom dip) ke zona baru yang menggemakan Act 1, menyorot foto favorit. | `Word Stagger` ritmis + `Marker Highlight` (`KAMU DAPATNYA AKU`) | **Foto 10** (foto berdua favorit) |
| **Act 7: Punchline & Pull-out** | `91.62 – 104.0s` | *Badannya belum kekar sementara bisa melar / Tapi hatinya baik / Fu-fu-fu-fu-fu-fu-fu-fu-fu* | Balik ceria: kata `MELAR` meregang horizontal tipis secara lucu, `HATINYA BAIK` hangat, lalu kamera **zoom-out lebar** menampilkan seluruh peta scrapbook! | `Stretch/Bounce` (`MELAR`) + `Marker Highlight` emas (`HATINYA BAIK`) + `Sine Wave` ceria (`FU-FU-FU`) | **Foto 11** (foto penutup lucu/hangat) |

### Stage 2 — Kartu Penutup & Download MP4
- Setelah kamera selesai zoom-out (`104s`), kartu ucapan muncul lembut di tengah:
  - Judul: **Selamat Ulang Tahun, [NAMA]**
  - Pesan pribadi dari Rifal (maksimal 2–4 kalimat agar nyaman dibaca di HP)
  - Tombol **`Putar Ulang`** & tombol **`Download Video (MP4)`**

---

## 3. Checklist Bahan yang Dibutuhkan dari Rifal

1. **Foto-foto** (`8–12 foto`) → taruh di `D:\undangan\ulangtahun\assets\photos\` (atau kirim path foldernya biar gua rapihin & optimalkan ukurannya):
   - 2–3 foto lucu/candid (Act 1–2)
   - 2–3 foto bareng/hangat (Act 3)
   - 4 foto terbaik/spesial (Act 4–5)
   - 1–2 foto favorit penutup (Act 6–7)
2. **Data Personalisasi:**
   - Nama yang ulang tahun
   - Ulang tahun ke berapa / tanggal (opsional, buat stempel di Jeda Napas)
   - Pesan penutup singkat buat kartu ucapan di akhir
   - Dari siapa (misal: *"dari Rifal"*)
