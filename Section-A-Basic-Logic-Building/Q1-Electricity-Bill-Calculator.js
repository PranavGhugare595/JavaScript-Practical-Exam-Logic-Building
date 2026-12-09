
// Q1: Smart Electricity Bill Calculator

let units = Number(prompt("Enter electricity units consumed:"));

let electricityCharges = 0;
let surcharge = 0;
let finalBill = 0;

// Calculate electricity charges
if (units < 0) {
    console.log("Invalid units. Please enter a positive number.");
}
else {
    if (units <= 100) {
        electricityCharges = units * 2;
    }
    else if (units <= 200) {
        electricityCharges = (100 * 2) + ((units - 100) * 3);
    }
    else {
        electricityCharges = (100 * 2) + (100 * 3) + ((units - 200) * 5);
    }

    // Calculate 5% surcharge
    if (electricityCharges > 1000) {
        surcharge = electricityCharges * 0.05;
    }

    // Calculate final bill
    finalBill = electricityCharges + surcharge;

    // Display bill
    console.log("----- ELECTRICITY BILL -----");
    console.log("Units Consumed:", units);
    console.log("Electricity Charges: Rs.", electricityCharges);
    console.log("Surcharge: Rs.", surcharge);
    console.log("Final Bill Amount: Rs.", finalBill);
}
