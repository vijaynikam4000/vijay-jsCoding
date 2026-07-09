/*
Based on Prototype create() create new object
Prototype based Object
*/

let product={
    pid:"product1",
    pname:"Iphone",
    price:809809

}

//Creates an object that has the specified prototype or that has null prototype.

let a = Object.create(product);
console.log(a.pid);
console.log(a.pname);
console.log(a.price);

