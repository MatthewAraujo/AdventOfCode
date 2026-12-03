// Helper para buscar o input do Advent of Code.
//
// Uso:
//   import { getInput, getLines } from './aoc.js';
//   const input = await getInput(1);      // string crua (sem \n final)
//   const lines = await getLines(1);      // array de linhas
//
// O cookie de sessão é lido de:
//   1. variável de ambiente AOC_SESSION, ou
//   2. arquivo .aoc-session na raiz do repo (ignorado pelo git).
// Pegue o valor do cookie "session" no DevTools do navegador (adventofcode.com).
//
// O input é baixado só uma vez e fica em cache em 2026/inputs/dayN.txt.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const YEAR = 2026;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const CACHE_DIR = path.join(HERE, 'inputs');

function readSession() {
    if (process.env.AOC_SESSION) return process.env.AOC_SESSION.trim();
    const file = path.join(ROOT, '.aoc-session');
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
    throw new Error(
        'Cookie de sessão não encontrado. Defina AOC_SESSION ou crie o arquivo .aoc-session na raiz do repo.'
    );
}

export async function getInput(day, { year = YEAR } = {}) {
    const cacheFile = path.join(CACHE_DIR, `day${day}.txt`);
    if (fs.existsSync(cacheFile)) {
        return fs.readFileSync(cacheFile, 'utf8').replace(/\n$/, '');
    }

    // Os puzzles abrem à meia-noite EST (UTC-5).
    const unlock = Date.UTC(year, 11, day, 5);
    if (Date.now() < unlock) {
        throw new Error(`O dia ${day} de ${year} ainda não foi liberado.`);
    }

    const res = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
        headers: {
            Cookie: `session=${readSession()}`,
            'User-Agent': 'personal aoc input helper (node fetch)',
        },
    });
    if (!res.ok) {
        throw new Error(`Falha ao buscar input (${res.status}): ${(await res.text()).trim()}`);
    }

    const text = await res.text();
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(cacheFile, text);
    return text.replace(/\n$/, '');
}

export async function getLines(day, opts) {
    return (await getInput(day, opts)).split('\n');
}
