import { getLines } from './aoc.js';

const grid = await getLines(3);

function solve(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const tree = (r, c) => grid[r][c] === '#';
    let total = 0;

    // Para cada par de árvores na mesma linha, o lado do quadrado é a distância
    // entre elas; basta conferir os outros dois cantos `size` linhas abaixo.
    for (let r = 0; r < rows; r++) {
        for (let c1 = 0; c1 < cols; c1++) {
            if (!tree(r, c1)) continue;
            for (let c2 = c1 + 1; c2 < cols; c2++) {
                if (!tree(r, c2)) continue;
                const r2 = r + (c2 - c1);
                if (r2 >= rows) break;
                if (tree(r2, c1) && tree(r2, c2)) total++;
            }
        }
    }

    return total;
}

console.log(solve(grid));
