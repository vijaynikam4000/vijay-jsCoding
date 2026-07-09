//3.filter(): search element form group of elements
//Returns the elements of an array that meet the
//  condition specified in a callback function.

let elements=[1,2,3,4,5,6,7,8,9,10];
console.log(elements);

//secnario: search only even number and return same

let evenNum = elements.filter(num=>num%2===0)
console.log(evenNum)

//================================================================================

console.log("---------");

let products=["Keyboard","Display","Printer","Mouse","Printer"];

//find printer is avialable in array or not

let prod = products.filter(prod_list=>prod_list.includes("Printer"));
console.log(prod);

//================================================================================
//OR

let matchEle=products.filter((ele)=>{
if(ele==="Printer")
{
    return ele;
}
})
console.log(matchEle);
console.log("-----------------------");
//================================================================================