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