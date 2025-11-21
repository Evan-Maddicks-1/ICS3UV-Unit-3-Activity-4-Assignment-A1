/**
* @author Evan Maddicks
* @version 1.0.0
* @date 2025-11-18
* @fileoverview this program calculates the cost of bolts, nuts and washers
*/
//constants
const bolt = 10
const nut = 5
const washer = 3

//user input
const bolts = Number(prompt("How many bolts would you like to purchase? "))
const nuts = Number(prompt("How many nuts would you like to purchase? "))
const washers = Number(prompt("How many washers would you like to purchase? "))

//print quantity
console.log("Number of bolts:\t\t" + bolts)
console.log("Number of nuts:\t\t" + nuts)
console.log("Number of washers:\t" + washers)

//order checking with if statements
if (nuts < bolts) {
  console.log("Check the Order - not enough nuts for the bolts you purchased.")
}
else if (washers < bolts) {
  console.log("Check the Order - not enough washers for the bolts you purchased.")
}
else {
  console.log("Order is OK.")
}

//calculate total cost
const totalCost = bolts * bolt + nuts * nut + washers * washer

//total cost
console.log("Your total cost of the order is " + totalCost + " cents.")
