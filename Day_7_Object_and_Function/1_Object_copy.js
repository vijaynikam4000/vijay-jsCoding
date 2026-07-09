
/* 
To copy array and Object we have spread operator(...)in Js
*/

let s1 = {
    name:"vijay",
    id:102,
    mob:75796552,
    address:"Nashik"
}

console.log(s1);

console.log("*************************");


let s2 = {...s1};

console.log(s2);

console.log("********************");


s2.name="Sai";
s2.div="ca";
console.log(s2);

console.log("*************************");

let a1 = ["Vijay", 102, "nashik"]

console.log(a1);

let a2=[...a1]
console.log(a2)

a2[0]="Sai";

console.log("*****************");
console.log(a2)
console.log("Length of array is : "+a2.length)

for(let i of a2)
{
    console.log(i);
}

console.log("*****************")

for(let i in a2)
{
    console.log(i);
}