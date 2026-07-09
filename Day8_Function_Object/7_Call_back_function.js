/*
CallBack function/Higher order function
-------------------------------------------
If any function itself pass as parameter to other function then 
that function we called call back/higher order function

*/

function test1(name)    // call back function, it pass as parameter to test2 function
{
    console.log("name is : "+name)
}

function test2(name, fun)
{
    fun(name);
}
test2("Vijay", test1);

//=================================================================================

/**
 * 
 * @param {number} a 
 * @param {number} b 
 */
function add(a,b)
{
    console.log("Addition is : "+(a+b));
    
}

function result(a,b, callback)
{
    callback(a,b);
}

result(10,20,add);

//================================================================================

let arr=[10,20,30,40]

arr.forEach((num)=>
{
   console.log(num);
})