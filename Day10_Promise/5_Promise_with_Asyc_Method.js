
console.log("Program Start..........");

let a = new Promise((resolve, reject)=>
{
    setTimeout(() => 
    {
        resolve("test case run in 4 sec...")
    }, 4000);
}
)

a.then((res)=>
{
    console.log("Result : "+res)
})

//=========================================================

let b = new Promise((resolve,reject)=>
{
    setTimeout(() => 
        {
          reject("Test case run in 2 sec...")
        }, 2000);
})

b.catch((err)=>
{
    console.log("Result : "+err)
})

//========================================================