/*
To create Immutable Object where we can not perform any 
operations on that object there we use freeze()
(cannot add,modify and delete)

Syntax:
---------------
Object.freeze()


Seal():
-------------------------
Here with seal() we can modify existing properties but 
adding new property even deleting existing not allowed

*/

//##############################################################################
// freeze() -- syntax === Object.freeze(variable_name)

//full object as immutable
const person={
    id:1010,
    name:"Sarin",
    city:"LA"
}

console.log(person);
console.log(typeof person);

Object.freeze(person)

// person.address = "Nashik"; // Add new properties in object
// console.log(person)
// person.city="US"; // modify existing property
// console.log(person);
// delete person.city; // delete property
// console.log(person);

// Above operation will not happen because object delcare as Freeze

//##################################################################################

console.log("-------------------------------");

// seal() -- syntax === Object.seal(variable_name) -- it will not modify existing properties

const browser={
    name:"chrome",
    version:145
}

console.log(browser);
console.log(typeof browser);//Object

Object.seal(browser);

browser.version=150; // modify existing property
console.log(browser);

// add new property
// browser.vendor="Google";//TypeError: Cannot add property vendor, object is not extensible
// console.log(browser);

//delete property
//delete browser.version;//TypeError: Cannot delete property 'version' of #<Object>
//console.log(browser);
