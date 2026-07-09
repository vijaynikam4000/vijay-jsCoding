/*
break
-----------
-break statment used to exit from switch and loop statement


continue
------------
- continue statment will skip certain part of code and continue
ietartion till the end of that expression

return:
--------------
during function
*/

// Break

for(let i=1; i<=10;i++)
{
    if(i>=5)
    {
        break;
    }
    else
    {
      console.log(i);
    }
}

console.log("********************");
    

for(let k=1;k<=10;k++)
{
    if(k===5)
    {
        continue;
    }
    else
    {
      console.log(k);
    }
}

console.log("**********************");

/*
Scenario: If Url of application is not appropriate
If link does not contains http or https protocol then 
no need to test that link this is applicable for baseUrl


2. All links in application
if link does not have href attribute then skip that link
*/

let j=1;
do{
let url="www.google.com";

//skip when url doen not contains protocol
if(!(url.includes("https") || url.includes("http")))
{
console.log("Url is Invalid and skip this");
continue;

}else{
    console.log("Url is valid ...Test It");
    
}
}while(j==10);
