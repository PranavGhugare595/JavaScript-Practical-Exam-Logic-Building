
// Q5: Username Validation System

let username = prompt("Enter your username:");

let isValid = true;
let hasNumber = false;

// Condition 1: Minimum 5 characters
if (username.length < 5) {
    console.log("Invalid: Username must contain at least 5 characters.");
    isValid = false;
}

// Condition 2: Username must not contain spaces
for (let i = 0; i < username.length; i++) {
    if (username[i] === " ") {
        console.log("Invalid: Username must not contain spaces.");
        isValid = false;
        break;
    }
}

// Condition 3: Username must start with an alphabet
let firstChar = username[0];

if (!((firstChar >= "A" && firstChar <= "Z") ||
    (firstChar >= "a" && firstChar <= "z"))) {
    console.log("Invalid: Username must start with an alphabet.");
    isValid = false;
}

// Condition 4: Username must contain at least one number
for (let i = 0; i < username.length; i++) {
    if (username[i] >= "0" && username[i] <= "9") {
        hasNumber = true;
    }
}

if (hasNumber === false) {
    console.log("Invalid: Username must contain at least one number.");
    isValid = false;
}

// Condition 5: Username must not end with a number
let lastChar = username[username.length - 1];

if (lastChar >= "0" && lastChar <= "9") {
    console.log("Invalid: Username must not end with a number.");
    isValid = false;
}

// Final result
if (isValid === true) {
    console.log("Username is VALID.");
}
else {
    console.log("Username is INVALID.");
}
