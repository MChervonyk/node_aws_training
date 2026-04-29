import { promisify } from 'node:util';
import { readFile } from 'node:fs';

const readFileAsync = promisify(readFile);

// Now readFileAsync returns a Promise
const data = await readFileAsync('hello.js', 'utf-8');