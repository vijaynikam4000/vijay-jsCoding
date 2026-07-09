
//split(): returns String array

let allTools="Selenium,Appium,Cypress,Postman,Playwright";
//index          0      1       2       3        4
console.log(allTools);


let tool= allTools.split(",");
console.log(tool);

console.log("********************");
// I want to retrive appium from allTools

console.log(tool[1]); // Appium

//Or 

let toolName = allTools.split(",")[1];
console.log(toolName);

console.log("**************************");


/*
Scenario: validate amount from bill

statment: Your total amount is 50000
validate amount should be less than 10000
*/


let bill="Your total amount is 5000";
//spilt the current string & get the amount

let amt = bill.split(" ")[4];
console.log(amt);
console.log(typeof amt);

// Convert that string into number 

let amount = Number(amt);
console.log(typeof amount);

// Validate 

if(amount < 100000)
{
    console.log("Amount match : Test Case pass...");
    
}
else 
{
    console.log("Amount is not match : Test Case Failed..");
    
}

console.log("****************************");

let date="13-June-2026";

let day=date.split("-")[0];

let month=date.split("-")[1];

let year=date.split("-")[2];


console.log(day);
console.log(month);
console.log(year);



