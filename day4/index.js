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
    // console.log('part 2: ', getMinimumSubsequence(barcodes.join('')))

    const megaBarcode = barcodes.join('');
    for (let i = 1; i < megaBarcode.length; i++) {
        let candidate = Array.from({length: i}, () => '');
        let isCandidateSuccessful = true;
        for (let j = 0; j < megaBarcode.length; j++) {
            if (megaBarcode[j] === '?') {
                continue;
            }

            if (!candidate[j % candidate.length]) {
                candidate[j % candidate.length] = megaBarcode[j];
            }

            if (megaBarcode[j] !== candidate[j % candidate.length]) {
                isCandidateSuccessful = false; 
                break;
            }
        }
        if (isCandidateSuccessful) {
            console.log('part 2: ', candidate.length);
            break;
        }
    }
}

main()