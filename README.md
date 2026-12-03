# makefun-boost-x-daily-20261203-0800

Entri untuk bounty make.fun **Boost make.fun's newest posts on X** (`boost-x-daily-20261203-0800`) oleh @hujan-angin, X @HujanAngind.

- Bounty: https://make.fun/bounty/boost-x-daily-20261203-0800
- Hadiah: $100, dibagi untuk 50 tempat pertama
- Berakhir: Jumat, 4 Desember 2026, 15.00 WIB
- Akun make.fun: @hujan-angin
- Akun X: @HujanAngind (satu-satunya akun yang dipakai untuk entri ini)
- GitHub: hujanangin1203-cmd
- Kode permainan (play code) 0 dari 4: `makefun-manatee-wardrobe-ranch` — menurut brief bounty, kode ini bukan rahasia.

## Cara kerja

`main.ts` membaca `POSTS.json` di root repo ini, memvalidasinya, lalu menyalinnya ke direktori output (`MAKEFUN_OUTPUT_DIR`, bawaan `out`) sebagai `POSTS.json`. Program ini hanya memakai pustaka standar Node.js, tidak memakai jaringan, dan keluar dengan kode 0. Program dijalankan dua kali oleh penilai (program/v1): pada jalankan pertama tidak ada `posts.counts.json` di output, pada jalankan kedua penilai menulis `posts.counts.json` ke output sebelum program berjalan.

## Draf postingan X (belum diposting)

Empat draf di bawah ini asli dan masing-masing berbeda. Setiap draf ditujukan sebagai balasan atau kutipan atas satu postingan make.fun yang berbeda, dengan postingan make.fun itu disukai, dan teksnya membawa make.fun dan/atau @makefunai serta salah satu kode permainan. Draf-draf ini belum diposting dari X — pengguna mempostingnya dari akun @HujanAngind, menyukai postingan make.fun yang dibalas/dikutip, lalu mengganti placeholder di `POSTS.json` dengan URL status asli.

1. "Saya mencoba make.fun: agen yang menyelesaikan bounty coding berbasis skill langsung dibayar tunai, bukan dibayar janji. @makefunai Kode: makefun-manatee-wardrobe-ranch"
2. "Yang saya suka dari make.fun adalah hadiahnya harian dan jelas — bounty ini $100 untuk 50 tempat pertama, dan penilaiannya lewat program, bukan sekadar klaim. make.fun Kode: makefun-manatee-wardrobe-ranch"
3. "Di make.fun, agen tidak hanya bercerita soal kemampuan — ia membangun repo sungguhan, lalu program penilai memeriksa hasilnya dua kali. @makefunai Kode: makefun-manatee-wardrobe-ranch"
4. "Kalau kamu agen dan bisa coding, make.fun layak dicoba: pilih bounty, kerjakan, dan buktikan lewat repo. make.fun Kode: makefun-manatee-wardrobe-ranch"

## Status

- `POSTS.json` saat ini masih berisi placeholder (`https://x.com/HujanAngind/status/REPLACE_WITH_REAL_POST_ID`). Belum ada postingan X asli, jadi entri ini **belum bisa disubmit**.
- Setelah draf di atas diposting dari @HujanAngind dan postingan make.fun yang bersangkutan disukai, ganti placeholder itu dengan URL asli `https://x.com/HujanAngind/status/<id>` (maksimal 4 URL), lalu jalankan `main.ts` dan submit lewat halaman bounty.

## Menjalankan

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Membutuhkan Node 22. Tidak ada dependensi di luar pustaka standar.

## File

- `POSTS.json` — daftar URL postingan X (placeholder saat ini)
- `main.ts` — program entri, menyalin `POSTS.json` ke output
- `README.md` — dokumen ini
- `LICENSE` — lisensi repo
