
//how to modify any existing property

//ObjectName.existingkey="Value"

//ObjectName['existingkey']="Value"

let empl={
        
          fname:"Vijay",
          age : 29,
          gender:"Male",
          sal : 25000,
          city: "Nashik"
         };

console.log(empl);
console.log("********************");

empl.age=30;
empl['city']="Pune";

console.log(empl);