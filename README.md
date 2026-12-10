# Little Muslim Genius – Adventure Learning Game

Permainan pendidikan untuk kanak-kanak 6 tahun (prasekolah dan persediaan Tahun 1). Ia mengandungi lima dunia ilmu: Bahasa Melayu, Matematik, Bahasa Inggeris, Bahasa Arab dan Hafazan Surah Lazim. Setiap dunia ada 10 tahap. Aplikasi juga ada sistem bintang, syiling dan lencana, serta dashboard ibu bapa/guru yang boleh memuat turun laporan PDF.

## Struktur fail

| Fail | Isi |
|---|---|
| `index.html` | Halaman utama, reka bentuk kaca (CSS) dan pemuat skrip |
| `app.js` | Enjin permainan, skrin, ganjaran, simpanan, dashboard, PDF, audio |
| `content.js` | Semua kandungan pembelajaran dan penjana soalan (boleh diubah suai) |
| `quran-data.js` | Teks al-Quran 10 surah (Rasm Uthmani). **Jangan ubah fail ini.** |

Teks al-Quran diambil terus daripada pakej `quran-json@3.1.2`, yang bersumberkan The Noble Qur'an Encyclopedia (quranenc.com). Transliterasinya daripada tanzil.net.

## Uji di komputer sendiri

Pelayar web menyekat sesetengah ciri jika fail dibuka terus (`file://`). Jadi, jalankan pelayan kecil dalam folder ini:

```bash
python3 -m http.server 8000
```

Kemudian buka `http://localhost:8000` dalam Chrome, Edge atau Safari.

## Terbitkan supaya boleh dibuka melalui pautan website

Ini fail statik sahaja. Tiada pangkalan data atau pelayan khas diperlukan.

### Pilihan 1: Netlify Drop (paling mudah, percuma)
1. Pergi ke https://app.netlify.com/drop
2. Seret folder ini (yang mengandungi `index.html`) ke dalam halaman tersebut.
3. Anda akan terus menerima pautan seperti `https://nama-rawak.netlify.app`. Daftar akaun percuma untuk menukar nama pautan.

### Pilihan 2: GitHub Pages
1. Cipta repositori baharu di GitHub, kemudian muat naik keempat-empat fail.
2. Pergi ke **Settings → Pages**, kemudian pilih **Deploy from a branch** → `main` / `root`.
3. Pautan anda ialah `https://namaanda.github.io/nama-repo/`.

### Pilihan 3: Vercel / Cloudflare Pages
Import folder atau repositori tersebut sebagai projek statik. Biarkan "build command" kosong.

**Tip untuk telefon/tablet:** Buka pautan dalam Chrome atau Safari, kemudian pilih **Add to Home Screen**. Aplikasi akan muncul seperti ikon apl biasa.

## Audio

- **Arahan suara (BM, Inggeris, Arab):** menggunakan suara sintesis pertuturan dalam peranti. Jika tiada suara Bahasa Melayu, suara Bahasa Indonesia digunakan. Pada Android, pasang Google Text-to-Speech supaya bunyinya lebih jelas.
- **Bacaan al-Quran:** BUKAN suara komputer. Selepas aplikasi diterbitkan di laman web sendiri, bacaan Sheikh Mishary Rashid Alafasy dimainkan terus daripada `everyayah.com`.
- **Audio luar talian (pilihan):** Cipta folder `audio/` dan letakkan fail MP3 bernama `SSSAAA.mp3` (contoh: `112001.mp3` untuk Al-Ikhlas ayat 1). Aplikasi akan menggunakan fail ini jika sumber dalam talian tidak dapat dicapai.
- Aplikasi **tidak menilai tajwid secara automatik**.

## Simpanan kemajuan

Profil murid, markah, bintang, syiling, lencana dan log aktiviti disimpan dalam pelayar peranti itu sendiri (`localStorage`). Tiada data dihantar ke mana-mana pelayan. Perkara yang perlu diketahui:
- Kemajuan terikat pada peranti dan pelayar yang digunakan.
- Jika data pelayar dikosongkan, rekod akan hilang. Muat turun laporan PDF secara berkala untuk simpanan.
- Satu peranti boleh menyimpan beberapa profil murid, contohnya untuk satu kelas.

## Dashboard ibu bapa / guru

Dashboard dibuka melalui butang **Ibu Bapa / Guru**, dan pengguna perlu menjawab soalan darab terlebih dahulu (sebagai kunci kanak-kanak). Dashboard memaparkan:
- Nama, umur, jumlah permainan, soalan dijawab, betul/salah dan masa digunakan
- Peratus penguasaan setiap subjek, berserta label Cemerlang, Baik, Sedang Menguasai atau Perlu Bimbingan
- Markah terbaik bagi setiap tahap, topik yang masih lemah dan aktiviti terkini
- Laporan PDF yang boleh dimuat turun

## Mengubah kandungan

Semua perkataan, gambar (emoji), ayat dan soalan ada dalam `content.js`. Contohnya, untuk menambah perkataan BM, tambah satu baris pada senarai `BMW`:

```js
{w:'BAJU', s:['BA','JU'], e:'👕'}
```

Setiap tahap mempunyai `learn` (kad belajar) dan `gen` (penjana soalan). Jenis soalan yang disokong ialah:

- `C(...)`: pilihan jawapan
- `B(...)`: susun
- `M(...)`: padankan
- `K(...)`: kumpul ke dalam bakul
