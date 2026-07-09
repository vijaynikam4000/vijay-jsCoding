//Destructuring in JavaScript is a syntax that lets you extract values from 
// arrays or properties from objects and assign them to variables in a concise way.

/*

Destructuring
---------------------------
It is a clean way to extract the elements/values from array/object
and assign it to variable in a single line

//rule:variable name should be same like object keys

*/

let arr = [10,20,30,40,50];
console.log(arr);
console.log(arr[1]);

console.log("*****************");

//Destructuring

let [n1,n2,n3,n4,n5]=arr;
console.log(n1)// 10
//console.log(n6)// ReferenceError: n6 is not defined

// OR

let [p,q,r]=[100,200,300];
console.log(p)//100


let[...pop] = [10,20,30,50,56,25,56,55,63,51,56]
console.log(pop);
console.log(pop[1])

//============================================================================

console.log("-----Object- desctructuring-------");
//rule:variable name should be same like object keys

let user =
{
    name : "Vijay",
   id : 101,
   city : "Nashi",
   Des : "QA"
}
   
console.log(user);

let {name, id, city, Des}= user;
console.log("Name is : "+name);

console.log("**********************************");

let customer={
    name:"Pooja",
    age:30,
    address:"Pune",
    phno:7987980,
    postalCode:465545,
    cid:6878
}

function data({name, age, address})
{
    console.log(name);
    console.log(age);
    console.log(address);
}
data(customer);

//===================================================================================

