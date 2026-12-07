const { getMinimumSubsequence, permute } = require("./getMinimumSubsequence");

describe('permute', () => {
    it('base case', () => {
        const set = new Set(['a', 'b', 'c', 'd']);
        const actualResult = permute(set, 1);
        ['a', 'b', 'c', 'd'].forEach(letter => {
            expect(actualResult).toContain(letter);
        })
    })

    it('longer permutations', () => {
        const set = new Set(['a', 'b', 'c', 'd']);
        const actualResult = permute(set, 3);
        [
            'aaa',
            'aab',
            'aac',
            'aba',
            'abb',
            'abc',
            'aca',
            'acb',
            'acc',
            'baa',
            'bab',
            'bac',
            'bba',
            'bbb',
            'bbc',
            'bca',
            'bcb',
            'bcc',
            'caa',
            'cab',
            'cac',
            'cba',
            'cbb',
            'cbc',
            'cca',
            'ccb',
            'ccc',
        ].forEach(sequence => {
            expect(actualResult).toContain(sequence);
        })
    })
})

describe('tests', (params) => {
    it('test case 1', () => {
        const actualResult = getMinimumSubsequence('rgbrgbrgbr');
        const expectedResult = 3;
        expect(actualResult).toEqual(expectedResult);
    })
    it('test case 2', () => {
        const actualResult = getMinimumSubsequence('?rv');
        const expectedResult = 2;
        expect(actualResult).toEqual(expectedResult);
    })
    it.only('test case 3', () => {
        const actualResult = getMinimumSubsequence('o??v???y');
        const expectedResult = 5;
        expect(actualResult).toEqual(expectedResult);
    })
    it('test case 4', () => {
        const actualResult = getMinimumSubsequence('??bg?v??');
        const expectedResult = 4;
        expect(actualResult).toEqual(expectedResult);
    })
    it('test case 5', () => {
        const actualResult = getMinimumSubsequence('??b?????');
        const expectedResult = 1;
        expect(actualResult).toEqual(expectedResult);
    })
    it('test case 6', () => {
        const actualResult = getMinimumSubsequence('???');
        const expectedResult = 1;
        expect(actualResult).toEqual(expectedResult);
    })
    it('test case 7', () => {
        const actualResult = getMinimumSubsequence('b???')
        const expectedResult = 1;
        expect(actualResult).toEqual(expectedResult);
    })
})