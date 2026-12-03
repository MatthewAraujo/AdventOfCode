import { getLines } from './aoc.js';

const array = await getLines(1);


const items = {};

for (let index = 0; index < array.length; index++) {
    const element = array[index];

    if (items[element]) {
        items[element] += 1;
    } else {
        items[element] = 1;
    }
}

const nums = Object.entries(items)
    .sort((a, b) => a[1] - b[1])
    .map(item => Number(item[0]));

console.log(nums)
const mult = nums[0] * nums[1] * nums[2];

console.log(mult);
