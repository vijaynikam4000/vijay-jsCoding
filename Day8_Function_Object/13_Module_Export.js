/*
Module export and import

any file structure is called module
export: will make data sharable
import: will help to read other exported data in file
*/

// Variable 

export let a =100;

// function 

export function add(c,b)
{
   return c+b;
}
let ad = add(10,20);
console.log("Additio is : "+ad)

// Class

export class student{

    id;
    name;
    
    constructor(id, name)
    {
        this.id = id;
        this.name = name;
    }

    show()
    {
        console.log("Id is from class : "+this.id);
        console.log("Name is from class : "+this.name);
        
        
    }

}
 
 let student_data = new student(101,"Vijay");
 student_data.show();




 //way 1
//export{student,add,a}