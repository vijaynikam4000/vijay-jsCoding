/*
Browser luanch scenario:
design function which accept browser name as parameter and  launch browser as
per name and return the value(boolean) form function  based on which we will open application
*/

/**
 * 
 * @param {String} browserName  
 */
function browsser_de(browserName)
{
    switch (browserName.toLowerCase().trim())
     {
        case "chrome":
            console.log("Test Case Running on chrome...");
            return true;
            break;
        case "edge":
            console.log("Test Case Running on edge...");
            return true;
            break;
        case "firefox":
            console.log("Test case running on firefox...");
            return true;
            break; 
        default:
            console.log("Invalid browser...");
            return false;
            
    }
}

let browser = browsser_de("");
console.log(browser);

let browser1 = browsser_de(" Chrome");
console.log(browser1);