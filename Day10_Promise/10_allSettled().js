

//allSettled(): returns result of all promises(resolve/reject)
// Return status of promise and result of promise also

let ps111=new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve("Task1 is completed");
    },3000);

})

let ps222=new Promise((resolve,reject)=>{
 setTimeout(() => {
        resolve("Task2 is completed");
    },1000);
})

let ps333=new Promise((resolve,reject)=>{
 setTimeout(() => {
        reject("Task3 is not completed");
    },4000);
})

Promise.allSettled([ps111,ps222,ps333]).then((res)=>{
console.log(res);

}).catch((res)=>{
console.log(res);

})