const getMinimumSubsequence = (input) => {
    const letters = new Set(input.split(''));
    console.log(letters);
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

    // const allowedLetters = new Set([...letters]);
    // allowedLetters.delete('?');
    // console.log({letters, allowedLetters});

    return 1
}

module.exports = {getMinimumSubsequence};