/*
rest parameters/spread operator
--------------------------------------
Spread operator(...) : Array/function
Array: copy array
function: in function to provide n number parameter to function we
use spread operator.
In function we called it as Rest parameters

-This is usefull to design dynamic function which will access set of parameters
-Rest parameter should be last parameter of your function
*/

function test1(id, name,address)
{
    console.log("Id is : "+id);
    console.log(("Name is : "+name));
    console.log(("address is : "+address));   
    
}

test1(101, "Vijay","Pune","Nashik");//here i can put only one value to declared parameter
//If i enter greater than parameter then system will give only one value

console.log("*********************");
//===================================================================================

//But if multiple value required for single parameter then used rest/spread operator

let test2=function(id1, name1, ...address1)
{
     console.log("Id is : "+id1);
     console.log("Name is : "+name1);
     console.log("Address is : "+address1);  
     
}

test2(1, "Sai", "Nashik", "Satara", "Mumbai");

//===================================================================================