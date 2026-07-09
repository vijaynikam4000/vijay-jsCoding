/*
hoisting:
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
console.log(a);
var a=100;
console.log(a);

/*console.log(b);//ReferenceError: Cannot access 'b' before initialization
let b=200; 
console.log(b);*/

/* console.log(c);  // ReferenceError: Cannot access 'c' before initialization
const c=3.14; 
console.log(c); */

