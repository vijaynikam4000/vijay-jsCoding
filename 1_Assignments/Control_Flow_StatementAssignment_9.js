
/*
Assignment1: 
Problem: 
Write a JavaScript program to check whether a number is even or odd. 
*/
let num = 7;

if (num % 2 === 0) {
    console.log("Even Number");
} else {
    console.log("Odd Number");
}

console.log("**********************");

/*Assignment2: 
Problem: 
Print the day of the week based on number (1–7). 
What you will use here? If-else or switch case? */

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day Number");
}

console.log("**********************");

/*Assignment3: 
Problem: 
Print all even numbers between 1 and 50. */

for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

console.log("**********************");

/*Assignment4: 
Problem: 
Reverse a number using a loop. 
Input:1234 
Output:4321 */

let num = 1234;
let reverse = 0;

while (num > 0) {
    let d = num % 10;
    reverse = reverse * 10 + d;
    num = Math.floor(num / 10);
}

console.log(reverse);

console.log("**********************");

/*Assignment5: 
Problem: 
Check whether a number is prime or not.  // Kindly help to solve this
*/