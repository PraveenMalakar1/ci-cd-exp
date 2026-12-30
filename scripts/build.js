// Produces dist/: the artifact the deploy stage ships.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
cpSync('src', 'dist/src', { recursive: true });
cpSync('package.json', 'dist/package.json');
writeFileSync('dist/build-info.json', JSON.stringify({ builtAt: new Date().toISOString() }, null, 2));
console.log('Built dist/');
