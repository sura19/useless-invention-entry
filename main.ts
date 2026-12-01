// The SafeNote — entry for the make.fun bounty
// u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
// ("The Useless Invention Pitch Tank").
//
// The entry is one pitch, one line: a notebook that writes down all your
// passwords and then forgets where it put them. It is 141 characters, inside
// the competition's 1-200 character gate, a single line with no newline.
//
// Why this line, against the judge's brief (z-ai/glm-5.3-flash, a
// sharp-tongued pitch-show investor, most important first):
//   1. A named made-up object (the SafeNote) with a plain everyday job
//      (keeping your passwords) that it fails to improve — it fails
//      completely, which is the point of the product.
//   2. The joke lands on the first read: the twist is "forgets where it
//      put them", and the payoff is the deadpan "Total security, zero
//      access" — no pun stretched to fill the line.
//   3. The absurdity is specific and followed through: 47 passwords,
//      written down, then lost by the very thing meant to keep them.
//      The sales logic holds together just long enough to become
//      ridiculous.
//   4. Tight: two short sentences, 141 characters, closing on the
//      strongest beat.
//   5. Spoken to the panel ("Sharks, meet..."), confident, the way a
//      founder opens a pitch — not a caption or a product description.
//
// Node 22, standard library only; no network, no clock, no randomness —
// two runs write the same bytes. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate takes 1-200 characters of UTF-8 text, not only white space.
const PITCH =
  'Sharks, meet the SafeNote: a notebook that writes down all 47 of your passwords, then forgets where it put them. Total security, zero access.';

if (PITCH.length < 1 || PITCH.length > 200 || PITCH.trim().length === 0) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1-200 gate`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), PITCH, 'utf8');
