
// Q2: Number Classification System

let num = Number(prompt("Enter a number:"));

// Check whether the number is positive, negative or zero
if (num > 0) {
    console.log("Number is Positive");
}
else if (num < 0) {
    console.log("Number is Negative");
}
else {
    console.log("Number is Zero");
}

// Check whether the number is even or odd
if (num !== 0) {
    if (num % 2 === 0) {
        console.log("Number is Even");
    }
    else {
        console.log("Number is Odd");
    }
}
else {
    console.log("Even/Odd classification is not required for zero");
}

// Check divisibility by both 3 and 5
if (num % 3 === 0 && num % 5 === 0) {
    console.log("Number is divisible by both 3 and 5");
}
else {
    console.log("Number is not divisible by both 3 and 5");
}

// Check number of digits
let absoluteNum = num;

if (absoluteNum < 0) {
    absoluteNum = -absoluteNum;
}

if (absoluteNum >= 10 && absoluteNum <= 99) {
    console.log("It is a Two-Digit Number");
}
else if (absoluteNum >= 100 && absoluteNum <= 999) {
    console.log("It is a Three-Digit Number");
}
else {
    console.log("It is an Other Number");
}
