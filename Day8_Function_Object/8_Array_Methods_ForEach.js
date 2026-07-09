/*
1.forEach(): Iteration and basic operation
2.map(): transform the array elements
3.filter(): search element form group of elements
4.reduced(): reduce array element in one form
*/

//1.forEach(): Iteration and basic operation

let arr = [10,20,30,40];

for(let i of arr)
{
    console.log(i);
    
}

console.log("*************************")

arr.forEach((num)=>
{
    console.log(num);
    
})

console.log("*************************")

//2==cube of every number

arr.forEach((num)=>{console.log(num*num*num)})

