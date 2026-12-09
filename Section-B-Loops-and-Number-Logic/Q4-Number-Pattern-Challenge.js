
// Q4: Number Pattern Challenge

let n = Number(prompt("Enter the number of rows:"));

// Validate input
if (n <= 0 || n % 1 !== 0) {
    console.log("Please enter a positive integer.");
}
else {

    // Increasing Pattern
    console.log("Increasing Pattern:");

    for (let i = 1; i <= n; i++) {

        let pattern = "";

        for (let j = 1; j <= i; j++) {
            pattern = pattern + j;
        }

        console.log(pattern);
    }

    // Reverse Pattern
    console.log("Reverse Pattern:");

    for (let i = n; i >= 1; i--) {

        let pattern = "";

        for (let j = 1; j <= i; j++) {
            pattern = pattern + j;
        }

        console.log(pattern);
    }
}
