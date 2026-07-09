
/*
Returns the position of the first occurrence of a substring, or -1 if it is not present.
*/
let month=["Jan","Feb","Mar","Apr","May","Jun","Apr","Jul","Apr"];

console.log(month);//[ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun' ]

let indexnum1=month.indexOf('Apr');
console.log(indexnum1);//3

console.log(month.indexOf('Aug'));//-1


//find index of 2 occurrence of Apr
console.log(month.indexOf('Apr',indexnum1+1));//4th position 6

//find the index of last entry of Apr
console.log(month.lastIndexOf('Apr'));//8