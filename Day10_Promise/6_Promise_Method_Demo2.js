
function getStatus()
{
    return new Promise((resolve,reject)=>{
        
        setTimeout(() => {
            resolve("Status is Pass! in 2sec");
        }, 2000);
    })
}

let status=getStatus();
console.log(status);//Promise { <pending> }

//=======================================================

//setteled this promise

//older/base: then() catch()
//modern : using async and await keyword

// getStatus().then((result)=>{
// console.log(result);

// })

console.log("=============");

//latest

async function testResult()
{
    let status = await getStatus();
    console.log(status)
}
testResult();

//======================================================================
console.log("=============");

function getUser()
{
    return new Promise((resolve,reject)=>{

        setTimeout(() => {
            let user={
                name:"Jay",
                id:1010
            } 
            resolve(user)       
        }, 2000);

    })
}

getUser().then((result)=>{
    console.log("User found");
    console.log(result);

})
console.log("----------------");