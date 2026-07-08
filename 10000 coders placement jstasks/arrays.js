// let a=[1,2,2,3,4,4,5];  1. //Remove Duplicates from Array
// let b=[];

// for(let i of a){
//     if(!b.includes(i))
//         b.push(i);
// }

// console.log(b);

/////////////////////////////////////////////////////////////////////

// let a=[1,9,3,4,5];   2.//Check Array is Sorted
// let sort=true;
// for(let i=0;i<a.length-1;i++){
//     if(a[i]>a[i+1]){
//         sort=false;
//         break;
//     }
// }

// console.log(sort);

////////////////////////////////////////////////////////////////////////
// let a=[0,1,false,2,"",3];   3.//Remove Falsy Values
// let b=[];

// for(let i of a){
//     if(i)
//         b.push(i);
// }
// console.log(b);

///////////////////////////////////////////////////////////////////

// let a=[1,2,2,3,4,4,5];  4.//Find Unique Elements
// let b=[];

// for(let i of a){
//     if(a.filter(x=>x==i).length==1)
//         b.push(i);
// }

// console.log(b);
//////////////////////////////////////////////////////////////////
// let a = [3, 1, 4, 1, 5, 9];  5. //Find the Largest Element in an Array

// let max = a[0];

// for (let i = 1; i < a.length; i++) {
//     if (a[i] > max) {
//         max = a[i];
//     }
// }

// console.log(max);

/////////////////////////////////////////////////////////////
// let a = [3, 1, 4, 1, 5, 9];   //6.Find the Second Largest Element 


// let max = -Infinity;
// let second = -Infinity;

// for (let i = 0; i < a.length; i++) {
//     if (a[i] > max) {
//         second = max;
//         max = a[i];
//     } else if (a[i] > second && a[i] != max) {
//         second = a[i];
//     }
// }

// console.log(second);

////////////////////////////////////////////////////////////
// let a = [1, 2, 3, 4];    7. //Sum of All Elements 
// let sum = 0;

// for (let i = 0; i < a.length; i++) {
//     sum += a[i];
// }

// console.log(sum);

/////////////////////////////////////////////////////////////////
// let a = [1, 2, 3, 4, 5];   8.//Sum of Even Numbers 
// let sum = 0;

// for (let i = 0; i < a.length; i++) {
//     if (a[i] % 2 == 0) {
//         sum += a[i];
//     }
// }

// console.log(sum);

//////////////////////////////////////////////////////////////////////
// let arr1 = [1, 2, 3];    1.//Intersection of Two Arrays

// let arr2 = [2, 3, 4]; 

// let result = [];

// for (let i = 0; i < arr1.length; i++) {
//     if (arr2.includes(arr1[i])) {
//         result.push(arr1[i]);
//     }
// }

// console.log(result);
/////////////////////////////////////////////////////////////////////////
// let arr = [1, 2, 4, 5];  2. //Find Missing Number

// let sum = 0;

// for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
// }

// let n = arr.length + 1;
// console.log((n * (n + 1)) / 2 - sum);

/////////////////////////////////////////////////////////////////

// let arr = [1, 5, -8, 9, 11];    //3.Find the Maximum Product of Two Elements

// arr.sort((a, b) => b - a);

// console.log(arr[0] * arr[1]);

//////////////////////////////////////////////////////////////