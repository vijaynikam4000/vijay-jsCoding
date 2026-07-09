
/*
DataType :
Primitive
1. Number
2. String
3. Boolean
4. undefined
5. Null
6. Bigint
7. Symbol

Non-Primitive
1. Object
2. Array
*/
//=====================Number======================
 console.log("***Number Demo***");

let a = 100;
console.log("Positive number is : "+a);
console.log("Datatype of a is : "+(typeof a))

let b = -50;
console.log("Negative number is : "+b);
console.log("Datatype of b is : "+(typeof b));

let c = 50.23;
console.log("Floating value is :"+c);
console.log("Datatype of c is : "+(typeof c));

//==============String (Define by single quotation , Double quotation, backtrick)===================

console.log("***String Demo***");

let name = 'vijay';
console.log("Name of Employee is : "+name);
console.log("Datatype of name is : "+(typeof name));

let name1 = "Nikam";
console.log("Employee surname is : "+name1);
console.log("Datatype of name1 is : "+(typeof name1));

let address =  `My name is Vijay, having 3 years of experience in IT, I am ISTQB Certified`;
console.log("Address of Employee is : "+address);
console.log("Datatype od address is : "+(typeof address));

console.log("Update the value");

let api = `{"id":100,
        data : {
             
             "year"=2026;
              "num52"=200;
              "name56"="java"
            }`
let update_num = 201;
let api1 = `{"id:100,
        data : {
             
             "year"=2026;
              "num52"=${update_num};
              "name56"="java"
            }`
console.log("Update value is :"+api1)
console.log("Datatype is : "+(typeof api1));


console.log("***Boolean****");

let b1 = true;
console.log("Condition is : "+b1);
console.log("Datatype of b1 is : "+(typeof b1));

console.log("********undefine*****************")
let ud;
console.log("Value of ud is :"+ud);
console.log("Datatype of value is : "+(typeof ud));

console.log("*******Null********")

let n= null;
console.log("Value of n is : "+n);
console.log("Datatype od n is : "+(typeof n));

console.log("******BigInt******");
let bignum = 1861579576266475n;
console.log("Value of bignum is : "+bignum);
console.log("Data Type of bignum is : "+(typeof bignum));

console.log("*********Non-Primitive*********");

console.log("*****Object******");

let obj = {};
console.log(obj);
console.log(typeof obj);

let hm = {fid:101, 
         kname:"Vijay"};
console.log(hm);
console.log(typeof hm);

let person={
        fname:"Sarang",
        id:101
        };

        console.log(person);//{ fname: 'Sarang', id: 101 }
        console.log(typeof person);//object


