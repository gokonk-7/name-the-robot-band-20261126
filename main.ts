import { mkdirSync, writeFileSync } from "node:fs";

// One line, 63 characters: a robot band name plus its hit song.
// Angle: the band is made of CAPTCHAs — the robots whose whole job is
// deciding whether YOU are a robot. The name is the prompt every human
// has clicked a hundred times, so it reads instantly as a band name.
// The hit song flips the script: the robots sing about proving they are
// NOT human, the exact inversion of the test they run on us. Two laughs,
// no filler, and it dodges the obvious cracks (no beep-boop, no 404,
// no "AC/DC" pun, no robot-uprising gag, no "band not found").
const LINE =
  'Select All Traffic Lights \u2014 hit song "Prove You\u2019re Not a Human"';

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
