//then() catch() finally()
//finally(): will always execute with any state of promise

function getUserData()
{
    return new Promise((resolve,reject)=>{
        
        let status=true;
        if(status)
        {
            setTimeout(() => {
            
            let user={
                name:"Smita",
                id:1010
            }
            resolve(user);
        }, 2000);
        }else{
            setTimeout(() => {
                reject("User not found!")
            }, 2000);
        }
        
    })
}


getUserData().then((res)=>{
console.log("User Found");
console.log(res);
}).catch((res)=>{
console.log(res);
}).finally(()=>{
    console.log("Looking for Automation Engineer!!!");
    
})