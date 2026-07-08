// let n = "7473183";   1.// sum of digits
// let sum = 0;

// for (let i = 0; i < n.length; i++) {
//     sum += Number(n[i]);
// }

// console.log(sum);
//////////////////////////////////////////////////////


// let n = "123";     2.// revers a number
// let rev = "";

// for (let i = n.length - 1; i >= 0; i--) {
//     rev += n[i];
// }
// console.log(rev);
///////////////////////////////////////////////////////////
// let n = 5;    3.//factorial of number
// let fact = 1;

// for (let i = 1; i <= n; i++) {
//     fact *= i;
// }

// console.log(fact);


////////////////////////////////////////////////////////////////////////

// let s = "Wonder";     4.middle characers of string
// let n = s.length;

// if (n % 2 == 0)
//     console.log(s.slice(n/2-1, n/2+1));
// else
//     console.log(s[Math.floor(n/2)]);

//////////////////////////////////////////////////////////////

// let n = "75547";     5.// Sum of First & Last Digit == Sum of Middle Digits

// let a = Number(n[0]) + Number(n[n.length-1]);
// let b = 0;

// for(let i=1;i<n.length-1;i++)
//     b += Number(n[i]);

// console.log(a==b ? "equal" : "not equal");


//////////////////////////////////////////////////////////////
// let n = "84719";     //6.Check Middle Digits are Less Than First & Last

// let first = Number(n[0]);
// let last = Number(n[n.length-1]);
// let flag = true;

// for(let i=1;i<n.length-1;i++){
//     if(Number(n[i])>=first || Number(n[i])>=last){
//         flag=false;
//         break;
//     }
// }

// console.log(flag);


////////////////////////////////////////////////////
// let s="Helloworld";    //7.Print Vowels in Reverse Order
// let v="";

// for(let i of s){
//     if("aeiouAEIOU".includes(i))
//         v+=i;
// }

// console.log(v.split("").reverse().join(""));
///////////////////////////////////////////////////
// let s="Helloworld";     //8.Print Vowels Only Once
// let v="";

// for(let i of s){
//     if("aeiouAEIOU".includes(i) && !v.includes(i))
//         v+=i;
// }

// console.log(v);

///////////////////////////////////////////////////////////////
// let s="madam";   //9.Remove Duplicate Characters from String
// let result="";

// for(let i of s){
//     if(s.split(i).length-1==1)
//         result+=i;
// }

// console.log(result);

//////////////////////////////////////////////////////////////////
// let s="JohnWick";  10.//Swap Uppercase & Lowercase
// let result="";

// for(let i of s){
//     if(i==i.toUpperCase())
//         result+=i.toLowerCase();
//     else
//         result+=i.toUpperCase();
// }

// console.log(result);

//////////////////////////////////////////////////////
// let s="NumberOne";    //11.Reverse Uppercase Letters Then Print Lowercase
// let u="";  
// let l="";

// for(let i of s){
//     if(i==i.toUpperCase())
//         u+=i;
//     else
//         l+=i;
// }

// console.log(u.split("").reverse().join("")+l);
///////////////////////////////////////////////////////////



