
// Q3: Digital ATM Withdrawal System

let balance = 10000;
let choice;
let amount;

do {
    // Display ATM Menu
    console.log("\n===== ATM MENU =====");
    console.log("1. Check Balance");
    console.log("2. Deposit Money");
    console.log("3. Withdraw Money");
    console.log("4. Exit");

    choice = Number(prompt("Enter your choice (1-4):"));

    switch (choice) {

        // Check Balance
        case 1:
            console.log("Your Current Balance is: Rs.", balance);
            break;

        // Deposit Money
        case 2:
            amount = Number(prompt("Enter deposit amount:"));

            if (amount > 0) {
                balance = balance + amount;
                console.log("Deposit Successful!");
                console.log("Updated Balance: Rs.", balance);
            }
            else {
                console.log("Invalid Deposit Amount!");
            }
            break;

        // Withdraw Money
        case 3:
            amount = Number(prompt("Enter withdrawal amount:"));

            if (amount <= 0) {
                console.log("Invalid Withdrawal Amount!");
            }
            else if (amount % 100 !== 0) {
                console.log("Withdrawal amount must be a multiple of 100!");
            }
            else if (amount > balance) {
                console.log("Insufficient Balance!");
            }
            else {
                balance = balance - amount;
                console.log("Withdrawal Successful!");
                console.log("Remaining Balance: Rs.", balance);
            }
            break;

        // Exit
        case 4:
            console.log("Thank you for using our ATM!");
            break;

        // Invalid Choice
        default:
            console.log("Invalid Choice! Please select 1 to 4.");
    }

} while (choice !== 4);
