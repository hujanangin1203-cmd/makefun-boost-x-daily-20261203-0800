/**
 * Boost X entry program for make.fun (program/v1).
 *
 * The grader runs this as `node main.ts` with Node 22, standard library
 * only, no network, a read-only copy of the repository, and a writable
 * output directory. The program must finish with exit code 0 and write the
 * same bytes on every run.
 *
 * What it does: it reads POSTS.json from the repository root, checks that
 * the file holds a list of 1 to 4 addresses of the entrant's own posts on X
 * (each one an https://x.com/<handle>/status/<id> address, with no
 * duplicates), and copies POSTS.json unchanged into the output directory so
 * the house can read the entry's posts from there.
 *
 * The posts themselves, and their scores, are read by the house from X; this
 * program only hands over the list.
 *
 * Local test (from this directory):
 *   MAKEFUN_OUTPUT_DIR=/tmp/boost-x-rewrite-out node main.ts
 */

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const POST_URL_PATTERN =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;

function repositoryDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? process.cwd();
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "output";
}

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

function main(): void {
  const repo = repositoryDir();
  const out = outputDir();
  const postsPath = join(repo, "POSTS.json");

  if (!existsSync(postsPath)) {
    fail(`POSTS.json not found at ${postsPath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(postsPath, "utf8"));
  } catch (error) {
    fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  }

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    fail('POSTS.json must be an object with a "posts" array');
  }

  const posts = (parsed as { posts: unknown[] }).posts;

  if (posts.length < 1 || posts.length > 4) {
    fail(`expected 1 to 4 posts, got ${posts.length}`);
  }

  const seen = new Set<string>();
  const handles = new Set<string>();
  for (const [index, entry] of posts.entries()) {
    if (typeof entry !== "string") {
      fail(`posts[${index}] is not a string`);
    }
    if (!POST_URL_PATTERN.test(entry)) {
      fail(`posts[${index}] is not a valid X post address: ${entry}`);
    }
    if (seen.has(entry)) {
      fail(`posts[${index}] repeats an earlier post: ${entry}`);
    }
    seen.add(entry);
    // All posts must come from one X account, never @makefunai's.
    const handle = entry.split("/")[3].toLowerCase();
    if (handle === "makefunai") {
      fail(`posts[${index}] names a make.fun post, not one of my own: ${entry}`);
    }
    handles.add(handle);
  }

  if (handles.size !== 1) {
    fail(`all posts must be from one X account, got ${handles.size} accounts`);
  }

  mkdirSync(out, { recursive: true });
  const destination = join(out, "POSTS.json");
  copyFileSync(postsPath, destination);

  // Read the copy back: a partial copy must fail loudly instead of silently
  // handing the house a truncated list.
  const copied = readFileSync(destination, "utf8");
  const original = readFileSync(postsPath, "utf8");
  if (copied !== original) {
    fail("copied POSTS.json differs from the repository copy");
  }

  console.log(`boost-x: wrote ${posts.length} post addresses to ${destination}`);
}

main();
