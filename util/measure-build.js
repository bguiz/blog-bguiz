const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { performance } = require('node:perf_hooks');

const root = path.join(__dirname, '..');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const steps = [
  ['font check', ['run', 'check:font']],
  ['Sass', ['run', 'sass:process']],
  ['CMS precompile', ['run', 'cms:precompile']],
  ['CMS bundle', ['run', 'cms:bundle']],
  ['Eleventy', ['exec', '--', 'eleventy']],
];

function directoryBytes(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).reduce((total, entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return total + directoryBytes(file);
    if (entry.isFile()) return total + fs.statSync(file).size;
    return total;
  }, 0);
}

for (const [label, args] of steps) {
  const start = performance.now();
  const result = spawnSync(npm, args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error(`${label} failed${result.signal ? ` (${result.signal})` : ` (exit ${result.status})`}.`);
    process.exit(result.status || 1);
  }
  console.log(`\n${label}: ${((performance.now() - start) / 1000).toFixed(2)}s\n`);
}

const dist = path.join(root, 'dist');
console.log(`Output bytes: ${directoryBytes(dist)}`);
for (const entry of fs.readdirSync(dist, { withFileTypes: true })) {
  const file = path.join(dist, entry.name);
  const bytes = entry.isDirectory() ? directoryBytes(file) : fs.statSync(file).size;
  console.log(`${entry.name}: ${bytes}`);
}
