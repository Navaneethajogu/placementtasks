
var shop = "Mini Shop";      
let price = 500;             
const tax = 50;              
let isMember = true;         

let items = ["Book", "Pen"]; 
items.push("Pencil");
items.push("Eraser");
let customer = {             
  name: "Navaneetha"
};

// Global Scope
let total = price + tax;

function bill() {
  // Function Scope
  let discount = isMember ? 50 : 0;   // Ternary Operator

  total -= discount;                  // Assignment Operator

  console.log("Customer:", customer.name);
  console.log("Items:", items);
  console.log("Total Bill:", total);
  // Comparison & Logical Operators
  console.log(total > 400 && isMember);
}
bill();
// Event Loop
setTimeout(() => {
  console.log("Payment Successful!");
}, 2000);