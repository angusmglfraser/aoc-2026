const fs = require('fs');

const getGrid = () => {
    const fileContent = fs.readFileSync('input.txt', { encoding: 'utf-8' });
    return fileContent.split('\n').map(str => str.split(''));
}

const countSquaresAtCoorrdinates = (grd, x, y) => {
    if (grd[x][y] !== '#') {
        return 0;
    }

    let result = 0;
    for (let offset = 1; x + offset < grd.length && y + offset < grd[x + offset].length; offset++) {
        if (grd[x + offset][y] === '#' && grd[x + offset][y + offset] === '#' && grd[x][y + offset] === '#') {
            result++;
        }
    }
    return result;
}

const countRotatedSquaresAtCoordinates = (grd, row, column) => {
    if (grd[row][column] !== '#') {
        return 0;
    }

    let result = 0;
    for (let rowOffset = 1; row + rowOffset < grd.length; rowOffset++) {
        for (let columnOffset = 1; column + columnOffset < grd[row + rowOffset].length; columnOffset++) {
            if (
                grd?.[row + rowOffset]?.[column + columnOffset] === '#'
                && grd?.[row + rowOffset + columnOffset]?.[column + columnOffset - rowOffset] === '#'
                && grd?.[row + columnOffset]?.[column - rowOffset] === '#'
            ) {
                result++;
            }
        }
    }
    return result;
}

const main = () => {
    const grid = getGrid();
    let squareCount = 0;
    let rotatedSquareCount = 0;
    for (let x = 0; x < grid.length; x++) {
        for (let y = 0; y < grid[x].length; y++) {
            squareCount += countSquaresAtCoorrdinates(grid, x, y);
            rotatedSquareCount += countRotatedSquaresAtCoordinates(grid, x, y);
        }
    }

    console.log(squareCount);
    console.log(squareCount + rotatedSquareCount)
}

main();