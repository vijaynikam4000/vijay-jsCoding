
/*
Array Iteration
-------------------
1.Simple for loop
2.For...of loop

for...of loop Vs for...in loop
----------------------------------
for...of loop
--------------
- this loop iterates over values
- this loop applicable to Array and String


for...in loop
-----------------
- this loop iterates over index/keys
- this loop applicable for Object

*/

let arr = [10,20,30,40,50];
console.log(arr);

// Simple for loop 

for (let i=0;i<arr.length;i++)
{
    console.log(arr[i]);
}

console.log("**************");

// For..of Loop

for(let k of arr) // for of loop returns value of array
{
   console.log(k);
}
 console.log("***********");

 // For..In Loop

 for(let y in arr)  // For In loop returns index of value
 {
    console.log(y);
 }