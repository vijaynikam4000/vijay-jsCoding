

// Unshift() -  Method is usedto add the value in start of array

let arr= [10,20,30,40];

console.log("Length of Array is : "+arr.length);
console.log(arr);

console.log("****************");

arr.unshift("Vijay", "Nikam");

console.log(arr);

console.log("Length of Array : "+arr.length)

console.log("****************");

for(let i of arr)
{
    console.log(i);
}

console.log("******************");

arr.unshift(108,109);

console.log(arr);
console.log("Length of Array are : "+arr.length);