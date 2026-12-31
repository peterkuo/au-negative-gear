// Australia Negative Gearing Tax Calculator emblem icon generator (180, 192, 512 PNG)
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n - 0.5;
      const ny = (y + 0.5) / n - 0.5;
      const adx = Math.abs(nx);
      // House roof triangle + walls + subtle gold badge dot
      const inRoof = ny >= -0.32 && ny <= -0.02 && adx <= (ny + 0.34) * 1.15;
      const inRoofInner = ny >= -0.24 && ny <= -0.02 && adx <= (ny + 0.26) * 1.15;
      const inWalls = ny > -0.02 && ny <= 0.30 && adx <= 0.27;
      const inWallsInner = ny > 0.04 && ny <= 0.24 && adx <= 0.20;
      const inDoor = ny >= 0.08 && ny <= 0.24 && adx <= 0.065;
      let color = 0x0f766e; // Australian Eucalyptus Teal background
      if ((inRoof && !inRoofInner) || (inWalls && !inWallsInner) || inDoor) {
        color = 0xf7f7f4; // Crisp ivory house silhouette
      } else if (ny >= -0.14 && ny <= -0.06 && adx <= 0.04) {
        color = 0xfbbf24; // Warm Australian wattle gold accent
      }
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
