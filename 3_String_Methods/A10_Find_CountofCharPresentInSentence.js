

//How to count number of occurrence for any character?: e

let ss5="Selenium WebDriver is webUi automation tool";

let count=0;
for(let i=0;i<ss5.length;i++)
{
    let ch=ss5.charAt(i);
    if(ch === 'e')
    {
        count = count+1;
    }
}
console.log("Total number of charcter e are: "+count);

console.log("***********************************");