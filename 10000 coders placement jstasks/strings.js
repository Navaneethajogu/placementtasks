// let s = "hello";  1.//Reverse a String : 
// let rev = "";

// for (let i of s) {
//     rev = i + rev;
// }

// console.log(rev);

/////////////////////////////////////////////////

// let s = "racecar";   2.//Check if a String is a Palindrome
// let rev = "";

// for (let i = s.length - 1; i >= 0; i--) {
//     rev += s[i];
// }

// console.log(s == rev);

////////////////////////////////////////////////////////////

// let s = "hello world";  3.//Count Vowels in a String

// let count = 0;

// for (let i of s) {
//     if ("aeiouAEIOU".includes(i)) {
//         count++;
//     }
// }

// console.log(count);

///////////////////////////////////////////////////////////////////
// let s="hello world";    4.//Remove Vowels
// let result="";

// for(let i of s){
//     if(!"aeiouAEIOU".includes(i))
//         result+=i;
// }

// console.log(result);

//////////////////////////////////////////////////////////////////

// let s="hello world";   5. //Convert String to Title Case
// let words=s.split(" ");

// for(let i=0;i<words.length;i++){
//     words[i]=words[i][0].toUpperCase()+words[i].slice(1);
// }

// console.log(words.join(" "));

/////////////////////////////////////////////////////////////////

// let s="123";  6.//Convert String to Number

// let n=0;

// for(let i=0;i<s.length;i++){
//     n=n*10+(s.charCodeAt(i)-48);
// }

// console.log(n);

// let s = "123";

// let n = Number(s);

// console.log(n);

///////////////////////////////////////////////////
// let s = "12345";   //7.Check if String Contains Only Digits

// console.log(!isNaN(s));
///////////////////////////////////////////////////////

// let s = "hello world";  8.//Count Occurrences of a Character

// let ch = "l";

// let count = 0;

// for (let i of s) {
//     if (i == ch) {
//         count++;
//     }
// }

// console.log(count);

//////////////////////////////////////////////////////////////

// let str = "The quick brown fox jumps over the lazy dog";   //Find the Longest Word

// let words = str.split(" ");
// let longest = "";

// for (let i = 0; i < words.length; i++) {
//     if (words[i].length >= longest.length) {
//         longest = words[i];
//     }
// }

// console.log(longest);
///////////////////////////////////////////////////////////////////////