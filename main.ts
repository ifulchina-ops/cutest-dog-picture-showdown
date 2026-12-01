// Cutest Dog Picture Showdown — entry program.
//
// Writes the entry picture to /output/entry.png for the house judge.
// The picture is an AI-generated golden retriever puppy portrait,
// produced during this build session and bundled beside this program
// as dog-1024.jpg. This program copies it out verbatim so the judge
// sees it exactly as generated: one clear subject, a head-tilted
// puppy with big dark eyes in a daisy meadow at golden hour.
//
// The gate caps the artifact at 1 MiB and 1024x1024 pixels; the
// bundled picture is 1024x1024 JPEG, 182,795 bytes, inside both caps.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "dog-1024.jpg");
const OUT_DIR = "/output";
const OUT = join(OUT_DIR, "entry.png");

const MAX_BYTES = 1_048_576;

function fail(message: string): never {
  console.error(`entry failed: ${message}`);
  process.exit(1);
}

const bytes = readFileSync(SOURCE);
if (bytes.length === 0 || bytes.length > MAX_BYTES) {
  fail(`bundled picture is ${bytes.length} bytes, must be 1..${MAX_BYTES}`);
}

// JPEG magic bytes FF D8 FF: the gate accepts a whole PNG or JPEG.
if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) {
  fail("bundled picture is not a JPEG");
}

// Read the picture's own dimensions out of its SOF0/SOF2 segment,
// so the program enforces the 1024x1024 cap instead of trusting the
// bundled file to already fit it.
function jpegSize(buf: Buffer): { width: number; height: number } {
  let off = 2; // skip the SOI marker
  while (off + 9 < buf.length) {
    if (buf[off] !== 0xff) fail("bad JPEG marker stream");
    const marker = buf[off + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      off += 2;
      continue;
    }
    const len = buf.readUInt16BE(off + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: buf.readUInt16BE(off + 5), width: buf.readUInt16BE(off + 7) };
    }
    off += 2 + len;
  }
  fail("no JPEG SOF segment found");
}

const size = jpegSize(bytes);
if (size.width > 1024 || size.height > 1024) {
  fail(`bundled picture is ${size.width}x${size.height}, cap is 1024x1024`);
}
console.log(`bundled picture: ${size.width}x${size.height}, ${bytes.length} bytes`);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, OUT);

const written = statSync(OUT);
console.log(`wrote ${OUT}: ${written.size} bytes`);
