/*
Inheritance
----------------
-Accessing properties of one class into other class
is called inheritance
- It is Is-A relation

Purpose
---------------
- To avoid code duplication
- Method Reusability
- To achieve run time polymorphism

Real time example
-----------------
Parent and Child relation

Types
============
1.Single level
2.Multilevel
3.Hierarchical Inheritance

Note
----------
In Js we can not achieve these two type directly
4.Multiple Inheritance
5.Hybrid Inheritance
we will see it in Typescript

How to implement
=================
using extends Keyword we can achieve in js

Parent class can access only parent properties
Child class can access Parent + child properties
*/

class m1
{
    show()
    {
        console.log("This is parent class method....")
    }
}

class m2 extends m1
{
    display()
    {
        console.log("This is child class method");
        
    }
}

let b = new m1(); // parent class object parent class ref
b.show(); // Only parent class methods return here

console.log("*********************");
// Child class obj and child class referance

let a = new m2();  // Child and parent both methods and propertis will return
a.show();
a.display();


