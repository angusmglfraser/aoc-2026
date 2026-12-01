const fs = require('fs');

const getNumbersArray = () => {
    const fileContent = fs.readFileSync('input.txt', { encoding: 'utf-8' });

    const nums = fileContent.split('\n').map(x => Number(x));
    return nums
}

const main = () => {
    const input = getNumbersArray();
    const map = {};

    input.forEach(num => {
        if (typeof map[num] === 'undefined') {
            map[num] = 0;
        }
        map[num]++;
    })

    const sortedEntries = Object.entries(map).sort((entry1, entry2) => entry2[1] - entry1[1]);
    console.log('Part 1: ', sortedEntries[0][0] * sortedEntries[1][0] * sortedEntries[2][0]);

    const lastIndex = sortedEntries.length - 1;
    console.log('Part 2: ', sortedEntries[lastIndex][0] * sortedEntries[lastIndex - 1][0] * sortedEntries[lastIndex - 2][0]);
}

main();