import { mkdir, writeFile } from "node:fs/promises";

// Variants considered against the judge brief (phone voice first, then
// comic timing, originality, economy, and a second turn):
// - Panic at 1%, ignored updates, and gravity meeting the screen:
//   vivid phone grievances, but the list stays a complaint catalogue.
// - Passwords, 3 a.m. searches, and every "on my way" lie, ending
//   with autocorrect confessing: the phone is not malfunctioning,
//   it is the only witness willing to testify.
// - Rehearsing a call, chickening out, then blaming a dropped call:
//   sharp and economical, though narrower than the witness line.
// - Updating 47 forgotten apps while the charger is lost: true to
//   phone life, but slow-phone jokes are a crowded field.
// The witness line wins: three specific secrets establish what the
// phone knows, then "confessing" reframes autocorrect as testimony.
const line =
  "I keep your passwords, your 3 a.m. searches, and every 'on my way' lie; autocorrect isn't betraying you, it's confessing.";

if (line.length < 1 || line.length > 200 || !line.trim()) {
  throw new Error(`line is ${line.length} characters`);
}

let written = false;
for (const target of ["/output/entry.txt", "entry.txt"]) {
  try {
    if (target.startsWith("/output/")) {
      await mkdir("/output", { recursive: true });
    }
    await writeFile(target, line, "utf8");
    written = true;
    break;
  } catch {
    // Fall through to the working-directory copy when /output is absent.
  }
}

if (!written) {
  throw new Error("could not write the entry");
}

console.log(`${line.length} characters`);
