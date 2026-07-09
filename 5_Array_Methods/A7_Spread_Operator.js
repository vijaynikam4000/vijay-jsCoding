/*
Spread Operator(...)/Rest parameter
--------------------------------------------
Using spread operator we can store n number entries 
for array and even we can pass n number parameters 
to function

how to copy array element?
---------------------------------
In Js using spread operator we can copy contents of one array
into another array

destructuring Array/Object
----------------------------
*/

let arr = [10,20,30];
console.log(arr);
console.log("**************");

let arr1 = ["Vijay", "Nashik"];
console.log(arr1);
console.log("*************")


let arr2 = [...arr,40, 50];
console.log(arr2);
console.log("****************");

let arr3 = [...arr,...arr1];
console.log(arr3);
