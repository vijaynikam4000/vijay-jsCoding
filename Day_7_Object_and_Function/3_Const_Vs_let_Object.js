
// Let Keyword == Can modify the object property, add the new properties,
//                 Delete the properties, object reference is mutable

// Let Keyword == Can modify the object property, add the new properties
//                Delete the properties, object reference is immutable

//#################################################################################

let student_data = {
                  
       name:"Vijay",
       id:102,
       city:"Nashik"
};

console.log(student_data)
student_data.address = "Pune"; // Add the property in object
console.log(student_data);
student_data.id=101;    // modify the property of objcet
console.log(student_data)
delete student_data.address; // delete the property of object
console.log(student_data)

student_data = {address : "Satara"}; // Reassign the referenece variable
                            // it is allowes in let so that let object is mutable
console.log(student_data) 

// ######################################################################################

console.log("*********************")

const employee_data= {
        
           emp_name :"Rajesh",
           emp_id : 252,
           emp_sal:25000
}

console.log(employee_data)
employee_data.address="Mumbai"; // Add the new property in object
console.log(employee_data)
employee_data.emp_id=250; // modify the property of object
console.log(employee_data)
delete employee_data.address; // Delete the property of object
console.log(employee_data);

//employee_data = {address : "Thane"} // Reassigned object reference via const is not 
// allowed Hence const object is immutable