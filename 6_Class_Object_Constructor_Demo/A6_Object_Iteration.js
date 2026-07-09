/*
Iteration for Object
for...in loop
------------------
Iterates over keys and index
*/

let empl={
        
          fname:"Vijay",
          age : 29,
          gender:"Male",
          sal : 25000,
          city: "Nashik"
         };

console.log(empl);
console.log("***********");

for(let i in empl)
{
    console.log(i);
}

console.log("*****************");

for(let k in empl)
{
    console.log("at Key : "+k+" : Value is : "+empl[k]);
}

