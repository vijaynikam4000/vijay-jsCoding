/*
To get any element from array we use [index] bracket notation

at()
in Js to get the element based on negative index use at(index)
positive index
negative index

array.slice(): return portio of array based index
-------------------
Returns a copy of a section of an array. For both start and end, 
a negative index can be used to indicate an offset from the end of the array. 
For example, -2 refers to the second to last element of the array.

syntax:
-----------
slice(startindex,endindex): startposition and endposition-1

 */

//Negative Index
//         -5,-4,-3,-2,-1 --- this is negative at index
let arr = [10,20,30,40,50];
//          0, 1, 2, 3 ,4 --- this is index

//[Index]

console.log(arr[1]); // 20
console.log(arr[2]); // 30

console.log("*******************");
//[Negative Index]

console.log(arr[-1]); //Undefined

console.log(arr.at(-3))//50 -- it will return last value of array

console.log("***************************");

//-ve index  -5 -4 -3 -2 -1
    let id=[10,20,30,40,50];
    //index  0  1  2  3  4

    console.log(id);
    console.log("****************");

// Negative Index --
// Slice 1 to 3

let slice1 = id.slice(1,3);// start index 1 and endindex
console.log("vakue "+slice1);

console.log("***********");

let slice2=id.slice(0,4);//here starts with 0 and return endindex-1

console.log(slice2);//[ 10, 20, 30, 40 ]

console.log("***********");

//one index
let slice3=id.slice(3);
console.log(slice3);//[40,50]

//one index
let slice4=id.slice(2);
console.log(slice4);//[30,40,50]

console.log("******************");

let slice5 = id.slice(-7)
console.log(slice5);

let slice7=id.slice(1,5);
console.log(slice7);//[ 20, 30, 40, 50 ]

//Wrong Index 

console.log("***************");

let slice6 = id.slice(6)
console.log(slice6);// []

let slice9=id.slice(8,15);
console.log(slice9);//[]

console.log("****************");




