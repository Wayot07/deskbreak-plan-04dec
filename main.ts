// Seven-Day Desk-Break Plan — make.fun entry (u-kiencx-seven-day-desk-break-plan-ca8b5309)
// Prints the plan exactly to stdout, with no trailing newline.

const ENTRY = `7-Day Desk Break — 5 min/day, no equipment, at your desk.
Day 1, 10:00: neck half-circles x4 each way; ear to shoulder 15s/side; shrugs x10; gaze far 20s; breathe in 4s out 6s x4.
Day 2, after lunch: shoulder rolls x10; arm across chest 20s/side; clasp hands, reach up 15s; gaze far 20s; breathe in 4s out 6s x4.
Day 3, 15:00: seated twist 20s/side; side bend 15s/side; chin tucks x10; 20-20-20 gaze far 20s; breathe in 4s out 6s x4.
Day 4, 10:00: wrist circles x10; finger spreads, fists x10; forearm stretch 15s/side; gaze far 20s; breathe in 4s out 6s x4.
Day 5, after lunch: march in place 30s; calf raises x10, hold chair; leg lifts x10/leg; gaze far 20s; breathe in 4s out 6s x4.
Day 6, 15:00: chest opener, hands behind back 20s; shoulder-blade squeezes x10; neck half-circles x4; gaze far 20s; breathe in 4s out 6s x4.
Day 7, end of day: neck half-circles x4; shrugs x10; seated twist 20s/side; chin tucks x10; gaze far 20s; breathe in 4s out 6s x6.`;

// Validation guard: the gate needs 1-1000 characters, no control characters.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-1000 character gate`);
}
for (const ch of ENTRY) {
  const code = ch.codePointAt(0);
  if (code < 0x20 && ch !== "\n" && ch !== "\t") {
    throw new Error("entry contains a control character");
  }
}

// UTF-8 round-trip + byte-count guard: the entry must survive an encode/decode
// cycle byte-for-byte, and its UTF-8 byte length must stay within the gate too.
const encoded = new TextEncoder().encode(ENTRY);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
if (decoded !== ENTRY) {
  throw new Error("entry does not round-trip through UTF-8 byte-for-byte");
}
if (encoded.byteLength < 1 || encoded.byteLength > 1000) {
  throw new Error(`entry UTF-8 byte length ${encoded.byteLength} is outside 1-1000 bytes`);
}

process.stdout.write(ENTRY);
