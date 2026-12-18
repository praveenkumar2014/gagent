#!/usr/bin/env node
/**
 * Cross-platform installer for GUIDESOFT Agent Crew.
 *
 *   node scripts/setup.mjs              # install dependencies
 *   node scripts/setup.mjs --mobile     # install, then add Capacitor platforms
 *   node scripts/setup.mjs --desktop    # install, then package the Electron app
 *   node scripts/setup.mjs --dev        # install, then start the dev server
 *
 * Works with npm and pnpm; falls back to corepack for pnpm-less machines.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const args = new Set(process.argv.slice(2));
const has = (flag) => args.has(flag);

function run(command, commandArgs, options = {}) {
  const label = [command, ...commandArgs].join(' ');
  console.log(`\n$ ${label}`);
  const result = spawnSync(command, commandArgs, {
    cwd: root,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    ...options,
  });
  if (result.status !== 0) {
    console.error(`\nFailed: ${label}`);
    process.exit(result.status ?? 1);
  }
}

function detectPackageManager() {
  const hasPnpm = spawnSync('pnpm', ['--version'], { stdio: 'ignore', shell: process.platform === 'win32' }).status === 0;
  if (hasPnpm) return 'pnpm';
  const hasNpm = spawnSync('npm', ['--version'], { stdio: 'ignore', shell: process.platform === 'win32' }).status === 0;
  if (hasNpm) return 'npm';
  console.error('Neither pnpm nor npm was found on PATH. Install Node.js 20+ first.');
  process.exit(1);
}

const pm = detectPackageManager();
const install = (extra = []) =>
  pm === 'pnpm' ? run('pnpm', ['install', ...extra]) : run('npm', ['install', ...extra]);

console.log(`GUIDESOFT Agent Crew setup - package manager: ${pm}`);

install();

if (has('--mobile')) {
  console.log('\nAdding Capacitor platforms (Android + iOS)...');
  run('npx', ['cap', 'add', 'android']);
  if (process.platform === 'darwin') {
    run('npx', ['cap', 'add', 'ios']);
  } else {
    console.log('Skipping iOS: `cap add ios` needs macOS with Xcode. Run it there later.');
  }
  run('npm', ['run', 'build']);
  run('npx', ['cap', 'sync']);
}

if (has('--desktop')) {
  console.log('\nPackaging the Electron desktop app for this platform...');
  const target = process.platform === 'win32' ? 'win' : process.platform === 'darwin' ? 'mac' : 'linux';
  run('npm', ['run', `desktop:build:${target}`]);
}

if (has('--dev')) {
  run('npm', ['run', 'dev']);
}

if (!has('--mobile') && !has('--desktop') && !has('--dev')) {
  const dist = join(root, 'dist');
  console.log(
    `\nDependencies installed.${existsSync(dist) ? '' : '\nNext: npm run dev   (web)  |  npm run desktop:dev  |  npm run mobile:sync'}`
  );
}
