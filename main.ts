// main.ts — entri bounty make.fun boost-x-daily-20261203-0800
// Hanya memakai pustaka standar Node.js, tanpa jaringan.
// Membaca POSTS.json di root repo, memvalidasinya, lalu menyalinnya
// ke direktori output (MAKEFUN_OUTPUT_DIR, bawaan "out") sebagai
// POSTS.json, supaya penilai dapat membacanya.
// Dijalankan dengan Node 22: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postsPath: string = join(botDir, "POSTS.json");
const raw: string = readFileSync(postsPath, "utf8");
const data: unknown = JSON.parse(raw);

if (typeof data !== "object" || data === null || !("posts" in data)) {
  throw new Error("POSTS.json harus berisi objek dengan kunci \"posts\"");
}

const posts: unknown = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  throw new Error("POSTS.json: \"posts\" harus berupa array");
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json: jumlah postingan harus 1 sampai 4");
}
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error("POSTS.json: setiap postingan harus berupa URL https://x.com/...");
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, "POSTS.json"),
  JSON.stringify({ posts }, null, 2) + "\n",
  "utf8",
);
console.log(`Wrote ${posts.length} post(s) to ${join(outputDir, "POSTS.json")}`);
