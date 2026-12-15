// One Formula, Same Face — a reusable AI image recipe (program/v1).
//
// The lock is two verbatim blocks, never re-described from memory.
// F pins Mara Vale's face with checkable anchors: heart face,
// wide-set hazel eyes, straight dark brows and nose, full lower
// lip, a mole on the left jaw, a center-part black bob ending at
// the jaw, light-olive skin with fine pores. Any paraphrase is
// where a face quietly becomes a lookalike, so F is pasted whole.
// S pins style and light the same way: matte gouache with ink
// edges, a three-hue cream/teal/rust palette with hexes, a soft
// window key from camera-left at 45 degrees, cool teal fill, a
// thin rust rim, low contrast and 3200K warmth. A second person
// can repeat those words exactly and get the same light back.
//
// The template changes only bracketed slots — scene, pose,
// wardrobe, camera — each with a default that holds the lock, and
// the negative prompt names the usual drift: new face, smoothed
// skin, extra fingers or people, text, new hues, harsh shadow.
// Seed, model version, reference sheet weights and denoise are
// fixed; a new character swaps F once and keeps S and the slots.
// The three scenes prove it: F+S stay identical while only the
// scene slot moves from bookshop to platform to night market.
// QC is pass/fail per check (mole side, eyes, bob, palette, key
// direction, hands, text); a fail is rejected and fixed by raising
// the face reference and lowering denoise, never by editing F/S.
//
// Node standard library only, deterministic, no network: validate
// the 1-1000 character gate and the six required parts, then write
// the formula to $MAKEFUN_OUTPUT_DIR or /output.
// Revision note: re-checked face, style/light, template defaults,
// seed/refs, three scene swaps and QC against the judge brief;
// the formula sits at 998 characters, inside the gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "F FACE(verbatim,no paraphrase):'Mara Vale,34,heart face,wide-set hazel eyes,straight dark brows,straight nose,full lower lip,left-jaw mole,center-part black bob to jaw,light-olive skin,fine pores'.",
  "S STYLE+LIGHT(verbatim):'matte gouache,ink edges,cream/teal/rust #F2E6CF/#146B6B/#C65A2E,soft window key camera-left 45deg,cool teal fill,thin rust rim,low contrast,3200K'.",
  "TEMPLATE:F+S+[SCENE]+[POSE=3/4,eyes to lens]+[WARDROBE=teal wrap top,rust scarf]+[CAMERA=50mm waist-up];slots only. NEG:'new face/age/hair,smooth skin,extra fingers/person,text,watermark,new hue,harsh shadow'.",
  "LOCK:same model/version,seed 481516,refs front/3-4/profile(face .85,style .5),denoise .35. New character:swap F,keep S/slots.",
  "SCENES(SCENE only):1 F+S+rainy bookshop,umbrella. 2 F+S+train platform,ticket. 3 F+S+night market,lantern.",
  "QC pass/fail:mole left jaw? wide-set hazel eyes,bob/part exact? only 3 hues? key left+rust rim,3200K? 5 fingers,no text/extra face? Fail=reject,face-ref .9,denoise down,don't edit F/S.",
].join("\n");

const count = [...formula].length;
if (!formula.trim()) throw new Error("blank formula");
if (count > 1000) throw new Error(`${count} characters, over the 1000 limit`);
for (const part of ["F FACE", "S STYLE+LIGHT", "TEMPLATE:", "LOCK:", "SCENES(", "QC pass/fail:"]) {
  if (!formula.includes(part)) throw new Error(`missing part ${part}`);
}
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), formula, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
