//how to delete any property object

// delete ObjectName.key; and objectName['Key']

let empl={
        
          fname:"Vijay",
          age : 29,
          gender:"Male",
          sal : 25000,
          city: "Nashik"
         };

console.log(empl);
console.log("*****************");


delete empl.age;
delete empl['sal'];

console.log(empl);