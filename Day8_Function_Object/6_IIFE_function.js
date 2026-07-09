/*
IIFE: Immediate Invoke Function Expression

It's a function that is defined and executed immediately after it's created.
*/


(function()
{
  console.log("Hello this is IIFE...")
})
();

console.log("***********************");
//===================================================================================

(function(name)
{
    console.log("Name is : "+name);
})
//();
("Vijay");

console.log("************************");
//===================================================================================

((num)=>
    { 
        console.log(num*num)
    })
(10);

console.log("*************************");

//===================================================================================

(function(browsername)
{
    switch(browsername.toLowerCase().trim())
    {
        case "chrome":
            console.log("Test case running on chrome");
            break;
        case "edge":
            console.log("Test case running on edge");
            break;
        case "firefox":
            console.log("Test case running on firefox");
            break;
        default:
            console.log("Test case running on invalid browser");
            
    }
})
("edge");