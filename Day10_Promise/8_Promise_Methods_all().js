//all()  race()  allSetteled()

/*
all() execute all promise in parallel
all():Creates a Promise that is resolved with an array of results 
when all of the provided Promises resolve, 
or rejected when any Promise is rejected.

if all promises are resolve the result will return paraller.
if any promise is reject then only reject promise will return
*/

let a = new Promise((resolve,reject)=>
    {
        setTimeout(()=>{
            resolve("task1 is completed")
        },3000)

    })

let b = new Promise((resolve,reject)=>
{
    resolve("task2 is completed...")
},1000)

let c = new Promise((resolve,reject)=>
{
    resolve("tesk3 is completed...")
},2000)
//========================================================

Promise.all([a,b,c]).then((res)=>{
    console.log(res)
}).catch((res)=>
{
    console.log(res)
})

console.log("---------------");

let a1= new Promise((resolve,reject)=>{

    setTimeout(() => {
        resolve("Task4 is completed....")
    },3000);
})

let b1 = new Promise((resolve,reject)=>
{
    setTimeout(() => {
        
        resolve("Test5 is completed")

    },2000)
})

let c1 = new Promise((resolve,reject)=>
{
    setTimeout(()=>
    {
      reject("Test6 is not completed...")
    },4000)
})


Promise.all([a1,b1,c1]).then((res)=>
{
    console.log(res)
}).catch((res)=>
{
    console.log(res)
})