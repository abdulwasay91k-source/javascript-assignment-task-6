// ===============================
// P1: Check Even or Odd
// ===============================

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

checkEvenOdd(8);


// ===============================
// P2: Calculate Square
// ===============================

function square(n) {
    return n * n;
}

console.log(square(5));


// ===============================
// P3: Print Table of a Number
// ===============================

function printTable(n) {
    for (let i = 1; i <= 10; i++) {
        console.log(n + " x " + i + " = " + (n * i));
    }
}

printTable(5);


// ===============================
// P4: Find the Maximum of Two Numbers
// ===============================

function findMax(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

console.log(findMax(10, 20));


// ===============================
// P5: Check Positive, Negative, or Zero
// ===============================

function checkNumber(num) {
    if (num > 0) {
        console.log("Positive");
    } else if (num < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }
}

checkNumber(-5);