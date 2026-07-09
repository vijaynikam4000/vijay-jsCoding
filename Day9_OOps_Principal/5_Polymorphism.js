/*
Polymorphism
=================
One thing in many form we can reuse that is Polymorphism


purpose
=============
Method Reusability

Real time example
==================
Communication,Payment Gateway,Ola,zomato


Types 
============
1.Compile time polymorphism 
2.Run time polymorphism

What is Compile time/Method Overloading
------------------------------------------
Method can be overloaded only when method has same name 
and different signature and declare in same class

different signature
----------------------
1.Number of parameters
2.type of Paremeter
3.Change Order of parameter

In Javascript Method Overloading not supported.
Js is interpreter based language we dont have compiler at the 
time of writing code, compiler involve at run time only
so that is a reason Js not support method overrloading


How to implement
=====================
Only Run time polymorphism we can achieve in Js
- IS-A relation(Inheritance)

What is RuntimePolymorphism?
----------------------------------
-To achieve run time polymorphism first two classes must be
in relation like parent and child (IS-A)
-Method Overriding
-When Classes in relation and we create same name method with
same syntax in parent and child class then child class override parent class
method .

From Child object you will get updated method

*/