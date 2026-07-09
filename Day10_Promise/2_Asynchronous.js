
//Asynchronous : task which need extra time to finish

console.log("Program starts......");

// Delay

setTimeout(()=>
    {
        console.log("Task is completing in 3sec");
    },3000);

console.log("Program End....");

// Here console.log("Program starts......"); run first and then
// console.log("Program End...."); will run then setTimeout will run once 3sec wait completed
//==========================================================================

console.log("----------------------------------");

 let response= fetch("https://www.google.com");
 console.log(response);  // pending

 /*
In modern Js if any method returns Promise<any>
then you need to handle it with async/await keyword

1.create async function and place code inside async function
2.the method which returns promise you need to write before that await keyword

await you can use only and only in asycn method

*/

async function apitest()
{
   let res = await fetch("https://www.google.com")
   console.log(res)
}

apitest(); 

console.log("---------------------------");

// async function apitest1()
// {
//    let res = await fetch("https://www.kjhgfdsrty.com") // invalid URL
//    console.log(res)
// }

// apitest1(); 