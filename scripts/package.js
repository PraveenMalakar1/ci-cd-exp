// Assembles dist/, the folder the container image ships. Next's standalone
// output leaves out static files, so they are copied in next to it.
import { cpSync, existsSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('.next/standalone', 'dist', { recursive: true });
cpSync('.next/static', 'dist/.next/static', { recursive: true });
if (existsSync('public')) cpSync('public', 'dist/public', { recursive: true });
console.log('Built dist/');
