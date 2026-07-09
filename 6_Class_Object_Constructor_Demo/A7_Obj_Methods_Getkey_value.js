/*
In Js we have Object interface
this interface has methods

keys()  -- Object.key(objectName) --- get key of object
values() -- Object.values(objectName) --- get values of key from object
entries() -- Object.entries(objectName)--- get key and values from object


*/

let empl={
        
        ename:"Vijay",
        age:29,
        mob:"59564",
        gender : "Male"
        };

console.log(empl);

console.log("********************");

// Retrive the key from object

let k = Object.keys(empl)
console.log(k);

console.log("**************");

// Retrieves the values of keys from object

let v = Object.values(empl);

console.log(v);
console.log("*************");

// Retrives keys and Values from object

let data = Object.entries(empl);
console.log(data);


