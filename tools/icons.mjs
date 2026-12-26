// Minimalist 13th-salary 2-instalment split icon for br-decimo-terceiro (#f5f3ec & #d9a441 on #2f5746).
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

function inRoundedRect(x, y, rx, ry, rw, rh, rad) {
  const cx = Math.max(rx + rad, Math.min(rx + rw - rad, x));
  const cy = Math.max(ry + rad, Math.min(ry + rh - rad, y));
  return x >= rx && x <= rx + rw && y >= ry && y <= ry + rh &&
    ((x >= rx + rad && x <= rx + rw - rad) || (y >= ry + rad && y <= ry + rh - rad) || Math.hypot(x - cx, y - cy) <= rad);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const rad = n * 0.045;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Top bar: 1st instalment (Nov 50% gross, full cream bar)
      const topBar = inRoundedRect(u, v, n * 0.18, n * 0.25, n * 0.64, n * 0.18, rad);
      // Bottom left bar: 2nd instalment net (Dec net)
      const botNet = inRoundedRect(u, v, n * 0.18, n * 0.51, n * 0.41, n * 0.18, rad);
      // Bottom right bar: INSS + IRRF tax portion (warm gold)
      const botTax = inRoundedRect(u, v, n * 0.63, n * 0.51, n * 0.19, n * 0.18, rad);
      // Subtle baseline rule
      const baseLine = inRoundedRect(u, v, n * 0.18, n * 0.76, n * 0.64, n * 0.035, n * 0.015);
      const color = botTax ? 0xd9a441 : (topBar || botNet || baseLine) ? 0xf5f3ec : 0x2f5746;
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
