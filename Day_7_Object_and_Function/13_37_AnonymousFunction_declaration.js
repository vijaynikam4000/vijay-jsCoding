/*
Function
------------------
Group of statement we can write to perform functionality is called function

In Javascript two types of Function
---------------------------------------
1.Function declaration
2.Function Expression(modern)
    2.1. Anonymous function (function without name)
    2.2. Arrow function
*/
//######################################################################################

//--------------------Anonymous FUnction---------------------------------------

let test1=function()
{
    console.log("Anonymous function is calling.....");
}

test1();

//----------------------With Parameter--------------------------------------

/**
 * 
 * @param {number} a 
 * @param {number} b 
 */
let test2=function(a, b)
{
   console.log("Addition is : "+(a+b));
   
}
test2(10,20);

//---------------------Parameter passing with return keyword----------------

/**
 * 
 * @param {number} a 
 * @param {number} b 
 */
let test3=function(a,b)
{
  return a+b
}

let add = test3(30,50);
console.log("Addition is : "+add);

//---OR

console.log("Addition is : "+test3(50,3));