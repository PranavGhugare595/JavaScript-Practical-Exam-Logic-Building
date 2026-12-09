
// Q7: Shopping Mall Billing System

let customerName = prompt("Enter customer name:");

let numberOfProducts = Number(prompt("Enter number of products:"));

let totalAmount = 0;
let totalQuantity = 0;

let productName;
let productPrice;
let quantity;
let productTotal;

// Accept product details
for (let i = 1; i <= numberOfProducts; i++) {

    console.log("Enter details for Product", i);

    productName = prompt("Enter product name:");
    productPrice = Number(prompt("Enter product price:"));
    quantity = Number(prompt("Enter quantity:"));

    // Calculate product amount
    productTotal = productPrice * quantity;

    totalAmount = totalAmount + productTotal;
    totalQuantity = totalQuantity + quantity;

    console.log("Product:", productName);
    console.log("Product Amount: Rs.", productTotal);
}

// Calculate discount
let discount = 0;

if (totalAmount < 1000) {
    discount = 0;
}
else if (totalAmount < 5000) {
    discount = totalAmount * 0.05;
}
else if (totalAmount < 10000) {
    discount = totalAmount * 0.10;
}
else {
    discount = totalAmount * 0.15;
}

// Calculate additional discount
let additionalDiscount = 0;

if (totalQuantity > 5) {
    additionalDiscount = 100;
}

// Calculate final bill
let finalAmount = totalAmount - discount - additionalDiscount;

// Customer category
let customerCategory;

if (finalAmount > 10000) {
    customerCategory = "Premium Customer";
}
else {
    customerCategory = "Regular Customer";
}

// Display bill summary
console.log("\n===== SHOPPING MALL BILL =====");

console.log("Customer Name:", customerName);
console.log("Total Products:", totalQuantity);
console.log("Total Amount: Rs.", totalAmount);
console.log("Discount: Rs.", discount);
console.log("Additional Discount: Rs.", additionalDiscount);
console.log("Final Amount: Rs.", finalAmount);
console.log("Customer Category:", customerCategory);

console.log("Thank you for shopping!");
