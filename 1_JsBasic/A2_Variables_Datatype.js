// Single Line Comment
/*
Multi Line Comment

How to print the statement in java script
=========================================
onsole.log("Message");
Ctr+S to save file
*/
console.log("I am going to learn Variables and Datatype Today");

/*
What is Variable :- Varibale is name of storage location where we can store tha data

Keyword use to declare the varibale 

1. var (which is older)
2. let (mutable data)
3. const (Immutable data)
====================================================================
Syntax - 
let/const variable_name =value
let age = 26;
=============================================================
Datatypes
------------
-datatypes define type of data which we can store into variable
-Js is dynamically type language so in this language we don't need
define data type for variable

In Js everything is Object(Interface)
-------------------------------
String/Number/Boolean/Object/Array...etc

Js support two types Of Datatypes
-------------------------------------
1.Primitive(primary datatypes)
------------------------------
    1.number
    2.string
    3.boolean
    4.undefined
    5.null
Added after ES6 but we dont use in Automation
    6.BigInt
    7.symbol

2.NonPrimitive(Object/reference details)
    Object
    Array

    typeof Operator
    ------------------
    In Js to check data type for variable we use typeof operator
*/

console.log("--------------------Number--------------------------");
/*
1. Every number like any positive integer and Negative integer
2. Decimal digit number is represented in JS as number type
*/
let num = 100;
console.log("Number Is : "+num);
console.log("Datatype of num varible Is : "+(typeof num));//Number

let negative_num = -100;
console.log("Number is Negative : "+negative_num);
console.log("Data Type of negative_num is : "+(typeof negative_num));

let num1 = 10.25;
console.log("Number is Negative : "+num1);
console.log("Data Type of num1 is : "+(typeof num1));

let isActive = true;
console.log(isActive);
console.log(typeof isActive);

console.log("-------------------String-----------------------");
/*
String is collection of charector
In JS 3 ways are we follow to declare string
1. Using single quotation 'Hello'   
2. Using Double Quotation "Hello"
Added ES6 version ----
3. Template String(using backtick) `HelloEveryone`
*/

let name = "Vijay";
console.log("Name is : "+name);
console.log("Data type of name is : "+(typeof name));

let name1 ='Rutuja';
console.log("Name of girl is : "+name1)
console.log("Data Type of name1 is : "+(typeof name1));

let name3 = "vijay Balkrishna Nikam";
console.log(name3)
console.log("Data Type of name3 is : "+(typeof name3));

// Template String

let address = `Panchavati, Nashik, @Maharashtra 422003.`;
console.log("Address is : "+address);
console.log("Data Type Of address is : "+(typeof address));

let intro = `My name is Vijay, having 5+ years of experience in IT. I am ISQTB certified tester`;
console.log(intro);
console.log(typeof intro);

/*
To modify the data from variable into template string by usin $
Syntax - ${VariableName}
*/

let cnum = 100;
let cname="javascript";

let course = `{ "pame" : "vijay",

             data : {
             
             "year"=2026;
              "num52"=200;
              "name56"="java"
            }
}`;
console.log(course);

// But i want to modify the nume56 value from template string--By using ${Variablename}
let course1 = `{ "pame" : "vijay",

             data : {
             
             "year"=2026;
              "num52"=200;
              "name56"=${cname}
            }
}`;
console.log(course1); ////// it will be given modify data
console.log(typeof course1);

console.log("---------undefined--------");

/*
When we declare any variable without initialization then
value and type of that variable will become undefined

default value for variable is undefined
*/

let dateOfBirth;
console.log(dateOfBirth);//undefined
console.log(typeof dateOfBirth);//undefined

console.log("---------null--------");
/*
null means unknown data
for null variable type of variable will be Object type
this is introduced as Bug in Js

*/

let policyManturityDate=null;
console.log(policyManturityDate);//null
console.log(typeof policyManturityDate);//object

console.log("-------ES6---------");
//BigInt NA automation

//console.log("Max number in Js: "+Number.MAX_VALUE);
// 1.7976931348623157e+308

//bigInt:biggest integer number to store use n as suffix value

let bignum=8779890887766545343234234n;
console.log(bignum);//8779890887766545343234234n;
console.log(typeof bignum);//bigInt

//Nonprimition
console.log("-------Js Object---------");
//Object literal way
//Object is Key and value pair in Js
//In Js Object we can defined with {}

let user={};
console.log(user);//{}
console.log(typeof user);//object

let person={
        fname:"Sarang",
        id:101
        };

        console.log(person);//{ fname: 'Sarang', id: 101 }
        console.log(typeof person);//object



        //next Session
//symbol: Is used to defined unique properties for Object NA for automation

let b=10;
let a=b++;
console.log(b);
console.log(a);


