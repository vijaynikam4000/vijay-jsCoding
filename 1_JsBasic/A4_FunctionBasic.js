

/*
Function
------------------
Group of statement we can write to perform functionality is called function

In Javascript two types of Fucntion
---------------------------------------
1.Function declaration
2.Function Expression(modern)
    2.1. Anonymous function (function without name)
    2.2. Arrow function
*/

console.log("******Function Declaration******");

function test1()
{
    console.log("Hello");
}
test1();

console.log("***Anonymous function***");

let test2=function()
{
   console.log("This is test2 function");
    
}
test2();

let test3 = function()
{
    console.log("Test3 function");
    
}
test3();

console.log("****Arrow function****");

let test4=()=>
{
    console.log("This is arrow function");
}
test4();

let test5 = ()=>{

    console.log("This is also arrow function");
    
}

test5();