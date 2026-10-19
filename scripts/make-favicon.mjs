import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = path.resolve('public/icons/favicon-32.png');
const dest = path.resolve('public/favicon.ico');
const sizes = [16, 32, 48];

function u16(n) {
  const b = Buffer.alloc(2);
  b.writeUInt16LE(n);
  return b;
}
function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32LE(n);
  return b;
}

const pngs = [];
for (const size of sizes) {
  pngs.push(await sharp(src).resize(size, size).png().toBuffer());
}

const count = pngs.length;
const headerSize = 6 + 16 * count;
let offset = headerSize;
const entries = [];
for (let i = 0; i < count; i++) {
  const size = sizes[i];
  const data = pngs[i];
  const entry = Buffer.concat([
    Buffer.from([size, size, 0, 0]),
    u16(1),
    u16(32),
    u32(data.length),
    u32(offset),
  ]);
  entries.push(entry);
  offset += data.length;
}

const ico = Buffer.concat([
  Buffer.concat([u16(0), u16(1), u16(count)]),
  ...entries,
  ...pngs,
]);

fs.writeFileSync(dest, ico);
console.log(`wrote ${dest} (${ico.length} bytes)`);
