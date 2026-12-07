class FancyMicrowave {
    value = 0;

    append(x) {
        this.value = (this.value * 10) + x
    }

    multiply(x) {
        this.value *= x;
    }

    divide(x) {
        this.value = Math.floor(this.value / x);
    }

    replace(x, y) {
        this.value = Number(`${this.value}`.replace(new RegExp(`${x}`, 'g'), `${y}`));
    }

    oct() {
        this.value = Number(this.value.toString(8));
    }

    backspace() {
        this.divide(10);
    }

    clear() {
        this.multiply(0);
    }
}

module.exports = FancyMicrowave;