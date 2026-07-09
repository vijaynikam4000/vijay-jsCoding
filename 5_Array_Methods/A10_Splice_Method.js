/*
splice()
----------------
using this method we can remove the element from any position and 
we can insert new element as per deleted elements like replacement into array

Removes elements from an array and, if necessary, inserts new elements in their place,
 returning the deleted elements.


Syntax:
---------------
splice(startIndex,deletecount,replaceElement)
*/

let id = [10,20,30,40,50];
console.log(id);
console.log("************");

let splice1 = id.splice(2,1)////starts with 2 index and delete 1 entry
console.log(splice1)//30
console.log(id)

console.log("**************");
//starts with 1 index and delete 2 entry

let splice2 = id.splice(1,2);
console.log(splice2);//20,40
console.log(id);//10,50

console.log("*************");

//start with 1 and delete 1 and insert 2 more fruits orange,grape

let splice3 = id.splice(1,1,"Vijay","Nikam");
console.log(splice3); // remove 10 and added vijay, Nikam
console.log(id);
console.log("***************");


let products=['mobile','laptop','mouse','keyboard','display'];

console.log(products);
//can we add elements without deleting elements
let deletedEntry4=products.splice(2,0,"printer","connector");
console.log(deletedEntry4);
console.log(products);

console.log("************");
//-ve index
let deletedEntry5=products.splice(-2,1,"Processor");
console.log(deletedEntry5);//[ 'keyboard' ]
console.log(products);//[  'mobile',  'laptop',  'printer',  'connector',  'mouse',  'Processor',  'display']

console.log("******************");

let deletedEntry6=products.splice(-4,3,"Smartdevice");
console.log(deletedEntry6);//[ 'connector', 'mouse', 'Processor' ]

console.log(products);//[ 'mobile', 'laptop', 'printer', 'Smartdevice', 'display' ]


//delete count required it will not insert new entry 
products.splice(-3,"mouse");
console.log(products);//[ 'mobile', 'laptop', 'printer', 'Smartdevice', 'display' ]