/*1.for loop
--------------
- When number of  iterations are known to you/fixed
Scenarios: calendar/datepicker 30/31/28/29
            dropdown/menu/list firxed number of options
*/

for(let i=1;i<=10;i++)
{
    console.log(i);
}

console.log("***************************");

for(let i=10; i>=1;i--)
{
    console.log(i);
}

console.log("****************************");

// Print sum of 100;

let sum = 0;

for(let i=1; i<=100; i++)
{
    sum = sum+i;
}
console.log(sum);

console.log("***************************");

let fact = 5;

for(let i=1;i<5;i++)
{
    fact = fact*i;
}

console.log(fact);