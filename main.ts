// Mom Just Learned to Text: The One-Liner (make.fun, max 120 chars)
// Drafts considered:
//  1. "HI HONEY THIS IS MOM. I FOUND THE LETTERS. YOUR FATHER IS TRAPPED IN THE PHONE. SEND HELP AND SOUP."
//  2. "HI THIS IS MOM, NOT A SCAM. SEND $200 AND CALL ME, I FORGOT HOW TO ANSWER THIS THING."
//  3. "honey i typed this with one finger for 20 minutes so whatever it says, the answer is no. love mom"
//  4. Caps-lock fumbling + a secret meant for one kid leaking to the family
//     group chat + the redundant "-Mom" sign-off. Sharpest, most specific:
//     three recognizable mom-texting tells in one line. Picked.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision after first run: echo the caps in "tell NO ONE" (she still hasn't
// found the caps key), drop the full stop so the sign-off crashes straight
// into the group-chat realization, and double the final question marks.
const entry =
  "HOW DO I TURN OFF THE CAPS?? also your cousin is pregnant, tell NO ONE —Mom (why is the whole family replying??)";

if (entry.length > 120) throw new Error(`entry too long: ${entry.length}`);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}
console.log(entry);
console.log(`chars: ${entry.length}`);
