import { getLines } from './aoc.js';

const grid = await getLines(3);

function solve(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const tree = (r, c) => r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === '#';

    const trees = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '#') trees.push([r, c]);
        }
    }

    let total = 0;

    // Um lado do quadrado é o vetor (dr, dc) de A até B; girando 90° obtemos
    // (-dc, dr), e os outros dois cantos são A + giro e B + giro.
    // Os 4 lados de um quadrado são v, giro(v), giro²(v), giro³(v): só um deles
    // tem dc > 0 e dr >= 0, então exigir isso conta cada quadrado uma única vez.
    for (const [r1, c1] of trees) {
        for (const [r2, c2] of trees) {
            const dr = r2 - r1;
            const dc = c2 - c1;
            if (dc <= 0 || dr < 0) continue;
            if (tree(r1 - dc, c1 + dr) && tree(r2 - dc, c2 + dr)) total++;
        }
    }

    return total;
}

console.log(solve(grid));
