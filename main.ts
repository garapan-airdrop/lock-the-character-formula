// Lock the Character, Lock the Look: one reusable AI-video formula
// (989 characters) that keeps an animated character recognizable in
// every shot, with stable voice, clean sound and a polished finish.
// Deterministic: no network, no clock, no randomness. Writes the
// formula to entry.txt in $OUTPUT_DIR (falling back to /output, then
// ./output) and exits immediately.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "LOCK-LOOK:swap[ ]only. 1 ANCHOR verbatim:Milo,9,round face,amber eyes,freckles,copper bob+teal streak,mustard hoodie,navy shorts,red shoes,key pendant,4-heads,flat2D,thick outline,palette locked",
  "2 SHEET:front/side/back/3-4,6 faces,outfit/prop CU,grey,same light;keep 3 refs(face/body/expression);reject drift",
  "3 SHOT:[ANCHOR]+[action/emotion]+[set/props]+[ECU/CU/MS/WS+move]+[light dir/temp];neg:morphing,bad hands,text,style-shift",
  "4 LOCK:refs every shot(.7-.85,LoRA if any),same seed;lock wardrobe/props/set;chain last frames;match eyeline/light dir;<=1 new/shot",
  "5 SOUND:1 voice(age/pitch/accent/pace),1 TTS/clone;lines<=12w,mark pauses;dialogue first,lip-sync to audio,check plosives;amb-28dB,music-20 ducked,SFX=action,peak-3dB",
  "6 QC:muted(identity?)+ears-only(voice?);flicker/morph:regen,ref up;deflicker,upscale2x last,24/30fps,1080p CRF18,AAC192k",
  "7 DRIFT?face:face-ref up;outfit:body ref;voice:regen,no pitch-shift;lips:shorten/re-time;set:reuse plate. Ship iff Milo named in all shots",
].join("\n");

function pickOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR?.trim();
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

// The bounty gate: entry.txt must be 1-1000 UTF-8 characters,
// trailing newline included. Fail loudly rather than ship a formula
// that breaks its own rules, and check all seven steps survived.
const chars = [...FORMULA].length;
if (chars < 1 || chars + 1 > 1000) {
  throw new Error(`formula breaks the gate: ${chars} chars + newline`);
}
for (const step of ["1 ANCHOR", "2 SHEET", "3 SHOT", "4 LOCK", "5 SOUND", "6 QC", "7 DRIFT"]) {
  if (!FORMULA.includes(step)) {
    throw new Error(`formula is missing step: ${step}`);
  }
}

const dir = pickOutputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), FORMULA + "\n", "utf8");
console.log(FORMULA);
