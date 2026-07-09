/*
return keyword
==================
- from any function if you wanted to return output/data then we use return keyword
- return statement is always last statement of function
-return keyword returns the result to calling function

*/

//#####################################################################################

/**
 * 
 * @param {number} a 
 * @param {number} b 
 */

function test1(a, b)
{
    return a+b;
}
let add = test1(10,20);  // formating
console.log("addition is : "+add);

//OR

console.log("Output is : "+test1(20,30));