

let u = Array.from("abc"); // creates an array from an iterable or array-like object.
console.log(u); // ['a','b','c']
console.log(u[2]); // c
console.log("Length of Array is : "+u.length);

console.log("****************");

for(let i=0; i<u.length;i++)
{
    console.log(u[i]);
}