//add new properties to the object

let empl={
        
          fname:"Vijay",
          age : 29,
          gender:"Male",
          sal : 25000,
          city: "Nashik"
         };

console.log(empl);
console.log("********************");

// Add the new properties in object  == ObjectName.key = value and object['key']=value

empl.designation="QA Engineer";
empl.DOB = "30-10-1996";
empl['height']="5.10inch";

console.log(empl);

