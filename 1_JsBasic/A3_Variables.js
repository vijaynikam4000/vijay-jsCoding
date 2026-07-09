

/*
What is Variable
-------------------------
Variable is name of storage location where we can strore data

To declare variable in Js we use keywords
-------------------------------------------
1. var (older)
--------------
-Scope: Global +Functional
-Redeclaration for Var is allowed
-Reassignment for Var is allowed
-Var is hoisted (before declaration of variable we can access the value)

Modern Js
2. let (mutable data)
--------------------------
-Scope: Global + Block scope
- For Mutable data we use let
-Redeclaration is not allowed
-Reassignment is allowed
-let is hoisted but due to TDZ(temporal dead zone) if you access/call variable before declaration it will throw error


3. const (Immutable data)
------------------------------
--------------------------
-Scope: Global + Block scope
-For Immutable data we use const
-Redeclaration is not allowed
-Reassignment is not allowed
-const is hoisted but due to TDZ(temporal dead zone) if you access/call variable before declaration it will throw error


Syntax
--------------
let/const variableName=value
Example:
let age=26;
let fname="Priyanka";

Scope:
============
1.Global:
------------------
Data declare in global scope we can access everywhere inside file/function and outside function also

2.Functional(var)
--------------------
Data declare inside function we can access it only withing function then it is called Fucntional scope
like local variable declaratio

3.Block scope(let + const )
--------------------
Data declare inside block(if/for/while...etc) and we can access that data within a block is called 
block scope


*/
console.log("------Global Scope------");

var fname ="Vijay";
let location ="Nashik";
const email ="vijay.nikam@gmail.com";

console.log("First Name Is : "+fname);
console.log("Location Is : "+location);
console.log("Email Id Is : "+email);

function test1()
{
   console.log("*Golbal data from function*");
   
   console.log("First Name Is : "+fname);
   console.log("Location Is : "+location);
   console.log("Email Id Is : "+email);
}
test1();

console.log("******Function Scope********");

function test2()
{
    var name ="Vijay Nikam";
    console.log("Name is : "+name);
    let age = 29;
    console.log("Age is : "+age);
    const salary = 25000;
    console.log("Salary is : "+salary);
  
}
test2();
/* console.log("*FUnction scope call ouside function*");

console.log(name); // Referenc error we can't access functional scope data outside

console.log("******************************************");*/

console.log("***Block Scope***");

if(true)
{
    let college = "SKH";
    const fees = 60000;
    console.log("College is : "+college);
    console.log("Fees is : "+fees);
        
}

console.log("Call block data outside the block");
/*console.log("College is : "+college); // reference erro we can not access block data outside block
  console.log("Fees is : "+fees);  // reference erro we can not access block data outside block
*/

console.log("********************************");

function test3()
{
    var a=20;
    console.log(a);
    if(true)
    {
        var a =30;
        console.log(a);
    }

    console.log(a);
}

test3();

console.log("**Redeclaration for Var Keyword**");


var tool = "Selenium";
var tool = "Java Framework TestNg";
var tool = "Playwright";
console.log("Tool after redeclaration for var keyword : "+tool);

console.log("**Reassigned for Var Keyword**");

var age1 =20;
age1 = 30;
console.log("Age is : "+age1)

console.log("******************************")

console.log("**Redeclaration for let Keyword**");


/* let branch  = "computer";
let branch = "IT";
let branch = "Software";  // Reference error for let and const redeclaration not allow
console.log("Tool after redeclaration for let keyword : "+branch);*/

console.log("**Reassigned for let Keyword**");

let sal =200000;
sal = 300000;
console.log("Age is : "+sal);

/* const y = 3.1;
y=3.4;  // Reference error for const reassigned not allow
console.log(y); */

function test4()
{
    let u =30;
    console.log(u);
    if(true)
    {
        let u=40;
        console.log(u);

    }
    console.log(u);
    
}
test4();