function isPositive(number) {
    return number > 0;
}

function isNegative(number) {
    return number < 0;
}

function isZero(number) {
    return number === 0;
}

function isEven(number) {
    return number % 2 === 0;
}

function describeNumber(number) {
    let description = "{ ";

    description += `positive: ${isPositive(number)}, `;
    description += `negative: ${isNegative(number)}, `;
    description += `zero: ${isZero(number)}, `;
    description += `even: ${isEven(number)}, `;
    description += `odd: ${!isEven(number)}`;
    description += " }";
    return description.trim();
}

console.log(describeNumber(8));
console.log(describeNumber(-3));
console.log(describeNumber(0));
console.log(describeNumber(7));