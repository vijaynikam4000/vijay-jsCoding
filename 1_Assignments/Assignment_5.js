/*
5. Const Behavior 
What will happen? 
const obj = { name: "Alice" }; 
obj.name = "Bob"; 
console.log(obj.name); 
obj = { name: "Charlie" }; // What happens here? 
*/

const obj = { name: "Alice" }; 

obj.name = "Bob"; // modification allowed 
console.log(obj.name); // Bob
console.log(obj); {name : 'Bob'}

//obj = { name: "Charlie" }; // TypeError - Assignment to constant variable. 

console.log("****************************");


// prime number

let num = 7;
let status = true


for(let i=2; i<num; i++)
{
    if(num%i===0)
    {
        status = false
        break;
    }
}
if(status)
{
    console.log(num + " is prime number");
    
}
else{
    console.log(num + " is not prime number");
    
}