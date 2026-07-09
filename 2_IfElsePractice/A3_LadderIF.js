
/*
For multiple condition validation we use ladderif
*/

let a=100, b=150, c=180;

if(a>b && a>c)
{
    console.log("a is greater than b and c")
}
else if(b>a && b>c)
{
    console.log("B is greater than a and c");
    
}
else
{
   console.log("C is greater than a and b");
   
}
