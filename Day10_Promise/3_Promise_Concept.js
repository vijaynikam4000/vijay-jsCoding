/*
- A Promise is an object used to managing asynchronous operataion
- promise allow you to write code that continue after a specific event occur
- Promises enabled the handling of data that is not currently available
but will be available in the future

- A promise has 3 states pending, resolve and reject

pending: This is initial state when the promise is neither fullfilled or rejetcted

fullfilled: This state means asynchronous operation associated with
promise has been successfully completed

Rejected: This state indicates that the asynchronus operation has failed
or been rejected

setteled
============
-when promise is either fullfilled or rejected it enter the settled state
-In this state there are two important methods
1.then():
------------
when promise successfully transitions to the fullfilled state, then method
allows you to specify a callback function that will work with completed data
-this is used to define what should happen when a successfull result is obtained

catch():
-----------
when promise transitions to the "rejected" state the catch method let you specify
a callback function that will work with rejected error
-This is used to handle situation where the operation fails

*/

//======================================================================

let myPromise=new Promise((resolve,reject)=>{

    let status=20;

    if(status===10)
    {
        resolve("Test Pass!");
    }else{
        reject("Test Fail!");
    }
})

// Settled
myPromise.then((result)=>
    {
        console.log("Resolve state: "+result);
    }).catch((error)=>
    {
        console.log("Reject state: "+error);
    })
console.log("-----------------------");

//======================================================================

//Reject promise
let rejectPromise=new Promise((resolve,reject)=>{
    reject("Promise is not completed!")
})

rejectPromise.catch((error)=>{
console.log("Reject:"+error);

})

console.log("-----------------------");

let rej = new Promise((resolve,reject1)=>
    {
        reject1("Promise is rejected1")
    })

rej.catch((error1)=>
    {
        console.log("Reject : "+error1);
    })

console.log("-------------------------------");

//======================================================================

//Resolve

let resol = new Promise((resolve, reject)=>
{
    resolve("Promise is resolved...");
})

resol.then((pas)=>
{
    console.log("resolve the test : "+pas)
})

//======================================================================