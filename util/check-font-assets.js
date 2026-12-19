const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const manifestPath = path.join(__dirname, 'font-assets.json');
const files = [
  '.fontello/config.json',
  'src/scss/components/_icon.scss',
  ...['eot', 'svg', 'ttf', 'woff', 'woff2'].map(ext => `src/fonts/blog-bguiz-icon-font.${ext}`),
];

const hashes = Object.fromEntries(files.map(file => [
  file,
  crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex'),
]));

if (process.argv[2] === '--update') {
  fs.writeFileSync(manifestPath, `${JSON.stringify(hashes, null, 2)}\n`);
  console.log('Updated font asset manifest.');
} else {
  const expected = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const changed = files.filter(file => hashes[file] !== expected[file]);
  const extra = Object.keys(expected).filter(file => !files.includes(file));
  if (changed.length || extra.length) {
    console.error(`Font assets differ from their manifest: ${[...changed, ...extra].join(', ')}`);
    console.error('Regenerate with npm run font and commit the config, generated assets, and manifest together.');
    process.exitCode = 1;
  } else {
    console.log('Font asset manifest matches.');
  }
}
