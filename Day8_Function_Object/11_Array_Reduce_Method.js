//4.reduced(): reduce array element in one form
//sum of elements of array /avg of element

let data=[10,20,30,40,50];

//sum of array elements

let sum=0;
for(let i of data)
{
sum=sum+i;
}

console.log("sum of array elements: "+sum);

console.log("--------");

let sumOfElement=data.reduce((sum,num)=>sum+num,0);//here 0 is initial value of sum
console.log(sumOfElement);

console.log("******************************");

let lis = ["Vijay", "Nikam", "QA"]

let sum1 = 0;
for(let i of lis)
{
   sum1 = sum1+i.length;
}

console.log(sum1);

console.log("************************");

let total =0;

let sum2 = lis.reduce((total,str)=>total+str.length,0);
console.log(sum2);
