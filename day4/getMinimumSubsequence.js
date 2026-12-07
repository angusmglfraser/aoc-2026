const permute = (set, length, acc = ['']) => {
    if (length === 0) {
        return acc;
    }
    
    let newAcc = [];
    // for each entry in set
    // add every entry onto every permutation that's in the buffer
    set.values().forEach(letter => {
        acc.forEach(str => {
            newAcc.push(`${str}${letter}`);
        })
    })

    return permute(set, length - 1, newAcc);
}

// why the hell was i enumerating every possible solution and testing it out
// instead of building up a solution from the input lmao
const getMinimumSubsequence = (input) => {
    const letters = new Set(input.split(''));
    if (letters.size === 1) {
        return 1;
    }

    if (!letters.has('?')) {
        for (let i = 1; i <= input.length; i++) {
            const pattern = input.substring(0, i);
            const testString = Array.from({length: Math.ceil(input.length / i)}, () => pattern).join('').substring(0, input.length);
            if (testString === input) {
                return i;
            }
        }
    }

    const allowedLetters = new Set([...letters]);
    allowedLetters.delete('?');

    const expr = new RegExp(`^${input.replace(/\?/g, '.')}$`)
    for (let i = 1; i <= input.length; i++) {
        const base = input.substring(0, i);
        const wildCardCount = base.match(/\?/g)?.length || 0;
        const permutations = permute(allowedLetters, wildCardCount);

        for (const p of permutations) {
            let baseCopy = `${base}`;
            for (let j = 0; j < p.length; j++) {
                baseCopy = baseCopy.replace('?', p[j]);
            }
            const testString = Array.from({length: Math.ceil(input.length / i)}, () => baseCopy).join('').substring(0, input.length);
            if (testString.match(expr)) {
                return i;
            }
        }

    }

    return -1
}

module.exports = {getMinimumSubsequence, permute};