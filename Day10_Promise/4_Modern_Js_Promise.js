
let p1 = new Promise((resolve, reject)=>{
   // resolve("Test case is paased..");
    reject("Failed")
})

p1.then((res)=>
{
    console.log("Result is : "+res);
}).catch((err)=>
{
    console.log("Error is : "+err)
})

// OR==========================================

let p2 = new Promise((resolve,reject)=>{
   resolve("Test case is paased..");
   //reject("Failed")
})

p2.then((res1)=>
{
    console.log("Result is : "+res1);
})

p2.catch((err1)=>
{
    console.log("Error is : "+err1)
})

//=======================================================================

let a1 = Promise.resolve("Promise Passed");
a1.then((result)=>
{
    console.log("Result : "+result)
})

let a2 = Promise.reject("Test Case Failed Modern Js");
a2.catch((re)=>
{
    console.log("Result : "+re)
})