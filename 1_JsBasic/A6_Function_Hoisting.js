/*hoisting:
------------
1.memory declare
2.execution

Hoisting
---------------
hoisting allow javascript to call variable /functions before even declaration and
-var type is fully hoisted and function declaration also fully hoisted

-let and const type variable are hoisted but they always stay in TDZ(Temporal dead zone)
if you try to call before declaration, you will get error

-for modern function Anonymous and arrow function before declaration if 
you call then you will get error
*/

test1();

function test1()
{
    console.log("This is test1 function");
    
}

/* test2();  // ReferenceError: Cannot access 'test2' before initialization

let test2 = function()
{
    console.log("This is Anonymous function");
    
}*/

/* test3();  // ReferenceError: test3 is not defined

let test=()=>{

    console.log("test3 is arrow function");
}*/