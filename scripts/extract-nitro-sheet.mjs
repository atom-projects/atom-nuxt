// Writes the sprite sheet PNG from a Nitro furniture bundle.
// Usage: node extract-nitro-sheet.mjs <bundle.nitro> <out.png>
import { readFileSync, writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

const [input, output] = process.argv.slice(2);

const bundle = readFileSync(input);

let offset = 2;

for (let file = 0; file < bundle.readUInt16BE(0); file += 1) {
  const nameLength = bundle.readUInt16BE(offset);

  const name = bundle.toString("utf8", offset + 2, offset + 2 + nameLength);

  offset += 2 + nameLength;

  const size = bundle.readUInt32BE(offset);

  const data = inflateSync(bundle.subarray(offset + 4, offset + 4 + size));

  offset += 4 + size;

  if (name.endsWith(".png")) {
    writeFileSync(output, data);

    process.exit(0);
  }
}

throw new Error(`No sprite sheet in ${input}`);
