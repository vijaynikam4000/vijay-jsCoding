
let arr = Array.of(5);

console.log(arr);
console.log(arr.length);

console.log("*****************");

let data = Array.of(101, "Vijay", 10.25);
console.log(data);
console.log("Length of Array : "+data.length);

data[4]="Nashik"; // add extra value of index 4 and skip index 3

console.log(data.length);
console.log(data);
console.log(data[3]);// undefined

for(let i of data)
{
    console.log(i);
}

console.log("****************");

