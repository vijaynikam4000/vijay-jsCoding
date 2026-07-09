/* while loop
--------------
- While loop is entry controlled loop
- when number of iterations are not fixed/unknown to you
Scenarios: Webtable(pagination)
         every page load time(page load timeout)
         some actions like click on arrow */

let i=1;

while(i<=10)
{
    console.log(i);
    i++;
}

console.log("*******************");

let i1=1;

while(i1<=5)
{
    console.log("Hello");
    i1++;
}

console.log("***********************");

//sum of digits logic
//90,123,1234 number of digits not fixed

let num=1020,rem,sum=0;

while(num>0)
{
    rem=num%10;
    num=Math.floor(num/10);
    sum=sum+rem;
}

console.log("Sum of digitis: "+sum);

console.log("-------------------");

let num1=12356,rm,res=0;

while(num1>0)
{
    rm=num1%10;
    num1=Math.floor(num1/10);
    res=res*10+rm;
}

console.log("Reverse number is: "+res);


/*
try
-----------
1.Write logic to test palindrome number
2.Write logic to test Armstrong number like 153
*/