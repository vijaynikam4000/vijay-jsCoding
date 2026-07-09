
import {studentData} from "./3_Getter_Setter.js"

// object 

let b = new studentData(101, "Sai")

b.display();
console.log("*************************");
console.log(b.getStudentMarks());// Original value 200
b.SetStudentMarks(300)  // set new marks
console.log(b.getStudentMarks()); // return new marks