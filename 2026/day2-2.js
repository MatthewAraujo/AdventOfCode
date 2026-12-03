import { getLines } from './aoc.js';

const array = await getLines(2);

function solve(input) {
    const colors = "roygbv";
    const counts = {};
    let current = 0;
    let total = 0;

    for (const instruction of input) {
        counts[instruction] = (counts[instruction] || 0) + 1;
    }

    for (let i = 0; i < input.length; i++) {
        let bestTarget = -1;
        let bestDistance = 0;

        for (const color of colors) {
            if (!counts[color]) continue;

            const target = colors.indexOf(color);
            const distance = (target - current + 6) % 6 || 6;

            if (distance > bestDistance) {
                bestDistance = distance;
                bestTarget = target;
            }
        }

        counts[colors[bestTarget]]--;
        total += bestDistance;
        current = bestTarget;
    }

    return total;
}

console.log(solve(array.join("")));
