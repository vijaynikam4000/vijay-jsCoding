/**
 * 
 * @param {String} broserName 
 */

let test1=function(broserName)
{
     switch (broserName.toLowerCase().trim())
     {
          case "chrome":
            console.log("Launch chrome browser");
            return true;
            break;

        case "edge":
            console.log("Launch Edge browser");
            return true;
            break;

        case "firefox":
            console.log("Launch Firefox browser");
            return true;
            break;
        default:
            console.log("Browser will not launch as It is invalid!");
            return false;
         
     }


}

let status = test1("edge");
console.log(status);
