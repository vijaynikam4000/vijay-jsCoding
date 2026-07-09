/*
Assignment on DataTypes,Variable and Operators
1. Identify the Data Type 
Write a program to declare the following variables and log 
their data types: 
let a = "Hello"; 
let b = 100; 
let c = true; 
let d = null; 
let e = undefined; 
let f = { name: "John" }; 
let g = [1, 2, 3]; 
let h = function() { 
}; 
*/

let a ="Hello";
console.log("Value of a is : "+a); // Hello
console.log("Data Type of a variable is : "+(typeof a)); // string

console.log("********************");
let b = 100; 
console.log("Value of b is : "+b); // 100
console.log("Data Type of b variable is : "+(typeof b));//Number

console.log("********************");
let c = true; 
console.log("Value of c is : "+c);//true
console.log("Data Type of c variable is : "+(typeof c));//boolean

console.log("********************");
let d = null; 
console.log("Value of d is : "+d);//null
console.log("Data Type of d variable is : "+(typeof d));// object

console.log("********************");
let e = undefined; 
console.log("Value of e is : "+e);//undefined
console.log("Data Type of e variable is : "+(typeof e));//undefined

console.log("********************");
let f = { name: "John" }; 
console.log(f);// name:'John'
console.log("Data Type of f variable is : "+(typeof f));//object

console.log("********************");
let g = [1, 2, 3]; 
console.log("Value of g is : "+g);// 1,2,3
console.log("Data Type of g variable is : "+(typeof g));// object

console.log("********************");

let h = function() { 
               
                }; 
h();//emty
console.log(typeof h)//function