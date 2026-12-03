import { getLines } from './aoc.js';

const array = await getLines(2);

function solve(input) {
    const colors = "roygbv";
    let current = 0;
    let total = 0;

    for (const instruction of input) {
        const target = colors.indexOf(instruction);
        const distance = (target - current + 6) % 6 || 6;

        total += distance;
        current = target;
    }

    return total;
}

console.log(solve(array.join("")))
