
/*
race():  race() returns resolve/reject first finished promise ) = 
It will check time whose time is less that promise will execute
*/

let p111=new Promise((resolve,reject)=>{
    setTimeout(() => {
        resolve("Task1 is completed");
    },3000);

})

let p222=new Promise((resolve,reject)=>{
 setTimeout(() => {
        reject("Task2 is not completed");
    },4000);
})

let p333=new Promise((resolve,reject)=>{
 setTimeout(() => {
        resolve("Task3 is  completed");
    },1000);
})

Promise.race([p111,p222,p333]).then((res)=>{
console.log(res);

}).catch((res)=>{
console.log(res);

})