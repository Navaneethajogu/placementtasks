const employees = [
  { name: "Alice", salary: 50000 },
  { name: "Bob", salary: 40000 },
  { name: "Charlie", salary: 60000 }
];

// call
function bonus(percent = 10) {
  return this.salary * percent / 100;
}

// filter + map
let result = employees
  .filter(emp => emp.salary > 45000)
  .map(emp => ({ ...emp, bonus: bonus.call(emp) }));

// reduce
let total = result.reduce((sum, emp) => sum + emp.bonus, 0);

// Output
result.forEach(emp =>
  console.log(`${emp.name} Bonus: ₹${emp.bonus}`)
);

console.log("Total Bonus:", total);

// bind
let b = bonus.bind(employees[0]);
console.log("Bind:", b());

// apply
console.log("Apply:", bonus.apply(employees[2]));

// Destructuring
const { name, salary } = employees[0];
console.log(name, salary);