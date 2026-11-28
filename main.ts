// Deterministic Node 22 entrypoint for news-image-20261127 (stdlib only, no network).
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceImagePath = join(import.meta.dirname, 'entry.png');
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destinationPath = join(outputDirectory, 'entry.png');

mkdirSync(outputDirectory, { recursive: true });
copyFileSync(sourceImagePath, destinationPath);
