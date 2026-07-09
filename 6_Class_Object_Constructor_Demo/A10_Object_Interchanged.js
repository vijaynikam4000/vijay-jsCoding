let u1=
{
    name:"Vijay"
}

let u2=
{
    name:"Parth"
}

let u3=
{
    name : "Rutuja"
}

console.log("*****************");

console.log(u1);//Vijay
console.log(u2);//Parth
console.log(u3);//Rutuja

console.log("****************");
u1=u2;

console.log(u1);//Parth
console.log(u2);//parth
console.log(u3);//Rutuja

console.log("****************");

u2=u3;

console.log(u1);//parth
console.log(u2);//Rutuja 
console.log(u3);//Rutuja

console.log("************************");

u3=u1;
console.log(u1);//parth
console.log(u2);//Rutuja
console.log(u3);//parth