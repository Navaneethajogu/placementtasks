// let arr = [["name", "Alice"], ["age", 25]]; 1.//Convert Array to Object


// let obj = {};

// for (let i of arr) {
//     obj[i[0]] = i[1];
// }

// console.log(obj);

////////////////////////////////////////////////////////////
// let obj1 = {a: 1, b: 2};   //2.Merge Two Objects

// let obj2 = {b: 3, c: 4};

// let obj = {};

// for (let i in obj1) {
//     obj[i] = obj1[i];
// }

// for (let i in obj2) {
//     obj[i] = obj2[i];
// }

// console.log(obj);
/////////////////////////////////////////////////////////////

// let obj = {a: 1, b: 2, c: 3}; 3. //Count Object Properties


// let count = 0;

// for (let key in obj) {
//     count++;
// }

// console.log(count);
////////////////////////////////////////////////////////////////

// let obj = {a: 1, b: 2, c: 3}; 4.//Get Object Keys

// let keys = [];

// for (let key in obj) {
//     keys.push(key);
// }

// console.log(keys);
//////////////////////////////////////////////////////////////////
// let obj = {a: 1, b: 2, c: 3};  5.//Get Object Values

// let values = [];

// for (let key in obj) {
//     values.push(obj[key]);
// }

// console.log(values);
///////////////////////////////////////////////////////
let obj = {"a":"b"};  6.//Check if Object is Empty


let flag = true;

for (let key in obj) {
    flag = false;
    break;
}

console.log(flag);
