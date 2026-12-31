'use strict';
const fs = require('node:fs');
const path = require('node:path');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDir).find((name) => name.endsWith('.in'));
const data = fs.readFileSync(path.join(inputDir, inputName));
const len = data.length;

// Worst case: at most 6 output bytes per line; cap covers the 500,000-line bound.
const out = Buffer.allocUnsafe(Math.min(len * 6 + 16, 8 * 1024 * 1024));
let outPos = 0;
let inQuotes = false;
let fields = 1;

for (let i = 0; i < len; i++) {
  const c = data[i];
  if (c === 34) { // '"'
    if (inQuotes && data[i + 1] === 34) {
      i++; // doubled quote inside quotes is one literal quote
    } else {
      inQuotes = !inQuotes;
    }
  } else if (c === 44) { // ','
    if (!inQuotes) fields++;
  } else if (c === 10) { // LF: write decimal field count followed by LF
    if (fields < 10) {
      out[outPos++] = 48 + fields;
    } else {
      const d5 = (fields / 10000) | 0;
      if (d5) out[outPos++] = 48 + d5;
      const d4 = ((fields / 1000) | 0) % 10;
      if (d5 || d4) out[outPos++] = 48 + d4;
      const d3 = ((fields / 100) | 0) % 10;
      if (d5 || d4 || d3) out[outPos++] = 48 + d3;
      const d2 = ((fields / 10) | 0) % 10;
      if (d5 || d4 || d3 || d2) out[outPos++] = 48 + d2;
      out[outPos++] = 48 + fields % 10;
    }
    out[outPos++] = 10;
    fields = 1;
    inQuotes = false;
  }
}

fs.writeFileSync(path.join(outputDir, inputName.slice(0, -3) + '.out'), out.subarray(0, outPos));
