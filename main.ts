import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Scene-Locked: The Milo Animation Formula — original text, written fresh.
const ENTRY = `MILO ANIMATION FORMULA — Scene-Locked
STORY: Milo the Orange Cat and the Rain Lantern. 60s, 12x5s scenes, 24fps, 16:9, seed 42.
CHARACTER LOCK — paste verbatim in every scene prompt: "Milo, a small orange tabby, round face, big amber eyes, white chest patch, three-striped short tail, head 1/3 of body, on hind legs, tiny yellow raincoat." Never reword it.
SOUND LOCK: piano + music-box, 72 BPM, C major; rain loop -18dB; lantern hum 220Hz, constant; Milo's voice soft, childlike, one take.
WORKFLOW: 1) Midjourney v6 stills (--ar 16:9, seed 42). 2) Runway Gen-3, motion 5, fixed camera. 3) Topaz 4K. 4) DaVinci: teal shadows, amber highlights. 5) Audacity to -14 LUFS.
SCENES: 1) Rainy street: Milo finds the lantern. 2) It flickers, hum rises. 3) Carried home, glow grows. 4) Lantern lights the street.
CAMERA: slow dolly-in, eye level, 35mm. LIGHT: lantern the only warm source. COLOUR: blue-grey rain vs amber glow, never drifting.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve("output");

// Only create/write inside the output dir; never remove the dir itself.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
