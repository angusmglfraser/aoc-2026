const { getMinimumSubsequence } = require("./getMinimumSubsequence");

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
    it('test case 3', () => {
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
})