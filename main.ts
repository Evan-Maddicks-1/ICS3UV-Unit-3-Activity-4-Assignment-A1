//constants
const bolt = 10;
const nut = 5;
const washer = 3;

// Get user input
let bolts = Number(prompt("How many bolts would you like to purchase? "));
let nuts = Number(prompt("How many nuts would you like to purchase? "));
let washers = Number(prompt("How many washers would you like to purchase? "));

// Print quantities
console.log("Number of bolts:\t\t" + bolts);
console.log("Number of nuts:\t\t" + nuts);
console.log("Number of washers:\t" + washers);

// Order checking using IF, ELSE IF, and ELSE
if (nuts < bolts) {
  console.log("Check the Order - not enough nuts for the bolts you purchased.");
}
else if (washers < bolts) {
  console.log("Check the Order - not enough washers for the bolts you purchased.");
}
else {
  console.log("Order is OK.");
}

//calculate total cost
let totalCost = bolts * bolt + nuts * nut + washers * washer;

//total cost
console.log("Your total cost of the order is " + totalCost + " cents.");
