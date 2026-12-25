import { cp, mkdir } from 'node:fs/promises';

const source = new URL('../android-template/src/main/res/', import.meta.url);
const destination = new URL('../android/app/src/main/res/', import.meta.url);
await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true, force: true });
console.log('Installed Han-kki Fit launcher icon resources.');
