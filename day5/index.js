const fs = require('fs');
const FancyMicrowave = require('./FancyMicrowave');

const permute = (set, length, acc = ['']) => {
    if (length === 0) {
        return acc;
    }
    
    let newAcc = [];
    // for each entry in set
    // add every entry onto every permutation that's in the buffer
    set.values().forEach(letter => {
        acc.forEach(str => {
            newAcc.push([...str,letter]);
        })
    })

    return permute(set, length - 1, newAcc);
}

const getButtons = () => {
    const fileContent = fs.readFileSync('input.txt', {encoding: 'utf-8'});
    const strings = fileContent.split(' ');
    return strings.map(str => {
        let matches = str.match(/\[(\d+)\]/);
        if (matches) {
            return {
                method: 'append',
                value: Number(matches[1]),
            }
        }

        matches = str.match(/\[\*(\d+)\]/);
        if (matches) {
            return {
                method: 'multiply',
                value: Number(matches[1]),
            }
        }

        matches = str.match(/\[\/(\d+)\]/)
        if (matches) {
            return {
                method: 'divide',
                value: Number(matches[1]),
            }
        }

        matches = str.match(/\[(\d+)->(\d+)\]/)
        if (matches) {
            return {
                method: 'replace',
                value: [Number(matches[1]), Number(matches[2])],
            }
        }

        if (str === '[oct]') {
            return {
                method: 'oct'
            }
        }

        if (str === '[bksp]') {
            return {
                method: 'backspace'
            }
        }

        throw new Error('bruh')
    })
}

const main = () => {
    const buttons = new Set(getButtons());

    const permutations = permute(buttons, 3);

    const visitedNumbers = {};
    const microwave = new FancyMicrowave();
    permutations.forEach(permutation => {
        permutation.forEach(instr => {
            switch(instr.method) {
                case 'append':
                    microwave.append(instr.value);
                    break;
                case 'multiply':
                    microwave.multiply(instr.value);
                    break;
                case 'divide':
                    microwave.divide(instr.value);
                    break;
                case 'replace':
                    microwave.replace(instr.value[0], instr.value[1])
                    break;
                case 'oct':
                    microwave.oct();
                    break;
                case 'backspace':
                    microwave.backspace();
                    break;
            }
        })
        if (!visitedNumbers[microwave.value]) {
            visitedNumbers[microwave.value] = [];
        }
        visitedNumbers[microwave.value].push(permutation);
        microwave.clear();
    })

    const total = Object.keys(visitedNumbers)
        .map(x => Number(x))
        .reduce((acc, value) => {
            return acc + value;
        }, 0);

    console.log('part 1: ', total)
}

main()