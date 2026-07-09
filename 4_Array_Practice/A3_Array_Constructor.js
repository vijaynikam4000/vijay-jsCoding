
/*
Constructor
-----------------
Is used to initialize object 
Constructor get called at the time Object creation
In Java/Js language Object creates with new Keyword

Array():Array Constructor

*/

let sid = new Array(5); // Here 5 is length of array.

sid[0]="Vijay";
sid[1]=101;
sid[2]="Nikam";
sid[3]="Nashik";
sid[4]=203;

console.log("Length of array is : "+sid.length);
sid[5]=25.15; // Dynamically add the length of array
sid[6]="Java Script";

console.log("Length of Array : "+sid.length);

console.log("**************");

let fdata = new Array(101, "Vijay", 350, 20.35, "Nashik");
console.log("Length of Array is : "+fdata.length);
console.log(fdata);

