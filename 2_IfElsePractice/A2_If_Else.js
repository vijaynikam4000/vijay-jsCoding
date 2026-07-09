/*
Using IF-else we can validate true/false both condition
*/

let a=100;
let b=200;

if(a>b)
{
    console.log("A is Greater than B");
    
}
else
{
 console.log("B is greater ");
}

// Even Number 

let k =37;
if(k%2===0)
{
   console.log("K value is Even")
}
else
{
    console.log("K Value is Odd");
    
}

//testing API status code should be 201

let statusCode=301;

if(statusCode === 201)
{
    console.log("POST call completed!");
    
}else
{
    console.log("POST call fail!");
    
}
console.log("----------------------");

//for any code which comes in range 200 to 299 is successfull

let resCode = 204;

if(resCode >=200 && resCode<=299)
{
    console.log("This is Successfull Response");
    
}
else
{
    console.log("This is Unsuccessfull Response");
}