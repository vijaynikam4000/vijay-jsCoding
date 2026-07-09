 //way 1
//export{student,add,a}


import { student,add, a } from "./13_Module_Export.js";

// alias

import * as details from "./13_Module_Export.js"

// variable

console.log("Varibale is : "+details.a);

// method

details.add();

// class level

details.student;

