// Function with Parameter

/*
What is parameter?
-----------------------
Parameter represent variable name

What is Argument?
--------------------
Arguments represents real data
*/

//##################################################################################

/**
 * 
 * @param {number} a 
 * @param {number*} b  
 */

function test2(a, b) //2 parameters here a and b are local
{
   console.log("Addition is: "+(a+b));
}
test2(10,20);

test2("Hello","All");// This is not good practice,because parameter set as number at line 17,18
                    // So call the function as per parameter type
test2(20,67);