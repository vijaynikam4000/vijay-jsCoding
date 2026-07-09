/*
Everything in Js is Dynamic Object
Object in Js enclosed with {}
Js object can have Data property with {key:value} form
and Object can have method 

In Js all the keys are by default string and Values are original value

Ways to declare an Object
--------------------------------
1. Object literal
2. Using class .....(added after ES6)
3.Constructor function .....(added after ES6)
4.using Prototype based object (Object interface)


Class 
--------------
Class is template to describe properties of object
class is group of similar type of objects

Object is any real world entity which has its state and behaviour

*/

console.log("**************************");

let personDate = {};
console.log(personDate);//{}
console.log(typeof personDate);

console.log("**********************");

let EmpData = {
                fname:"Vijay",
                Id : 102,
                District:"Nashik",
                Age : 29,
                Mob:123548
              };

console.log(EmpData);
console.log(typeof EmpData);

console.log("*******************");