/*
Class 
--------------
Class is template to describe properties of object
class is group of similar type of objects

Object is any real world entity which has its state and behaviour
-Js object we can create using new keyword

Constructor
=================
- constructor is special method used to initialize object
- Js constructor name and class name should not be same
- we declare constructor using constructor keyword
- In Js only one constructor allowed
- Js constructor get called at the time of Object creation
- Constructor overloading is not possible is Js


this keyword
----------------
This keyword refers current clas object properties
- any current class property and method we can access using this keyword
*/

class student
{
//data: public by default:class level data
    id;
    name;

    constructor(id,name)//Local
    {
      this.id=id;
      this.name=name;
    }

    show()
    {
        console.log(this.id);
        console.log(this.name);
    }

}

//Object: craete using new keyword

let a = new student(101,"Vijay");
a.show();

console.log("------------------------");

class Employee
{
    id;
    fname;
    sal;

    constructor(id,fname,sal)
    {
        this.id=id;
        this.fname=fname;
        this.sal=sal;
    }

    //SyntaxError: A class may only have one constructor
    // constructor(id,name)  // Constructor overloading is not possible is Js
    // {
    //     this.id=id;
    //     this.name=name;
    // }
}

// Object Creation

let e1 = new Employee(101,"Vijay",25000);
console.log(e1.id)
console.log(e1.fname);
console.log(e1.sal);

console.log("--------------");

let e2 = new Employee(102,"Rutuja",30000);
console.log(e2.id)
console.log(e2.fname);
console.log(e2.sal);