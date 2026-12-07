const fs = require('fs');
const { getMinimumSubsequence } = require('./getMinimumSubsequence');

const main = () => {
    const fileContent = fs.readFileSync('input.txt', {encoding: 'utf-8'});

    const barcodes = fileContent.split('\n');

    let accumulator = 0;
    barcodes.forEach(code => {
        accumulator += getMinimumSubsequence(code);
    })

    console.log('part 1: ', accumulator)
}

main()