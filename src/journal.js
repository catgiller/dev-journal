#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'journal');
const wanted = process.argv[2];

function main() {
  if (!fs.existsSync(dir)) {
    console.log('No journal entries yet.');
    return;
  }
  const files = fs
    .readdirSync(dir)
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.md$/.test(f))
    .sort();
  const show = wanted ? files.filter((f) => f === wanted + '.md') : files;
  if (show.length === 0) {
    console.log('No entries found.');
    return;
  }
  for (const file of show) {
    console.log('=== ' + file.replace(/\.md$/, '') + ' ===');
    console.log(fs.readFileSync(path.join(dir, file), 'utf8').trim());
    console.log();
  }
}

main();
