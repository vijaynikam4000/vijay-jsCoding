/*
Super keyword
=================
help to call immediate parent class variable,method and constructor
-Immediate parent properties we can call inside child class

-In Inheritance child class has to called parent class constructor
using super()
-constructor call should be first line of constructor

- Immediate parent method you can call using super keyword
- Immediate parent variable you can call only through method
*/

class Parent
{
    pid=1010;
    

    constructor()
    {
        console.log("Parent Constructor calling.....");
        
    }

    getParentIncome()
    {
        console.log("Parent income is $17000");
        
    }
//getter
    getPid()
    {
        return this.pid;
    }

}

class Child extends Parent
{
    cid=2020;

    constructor()
    {
        super();//super constructor
        /*ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
        */
        console.log("Child constructor is calling");
        
    }

    getChildIncome(){

        console.log("Child id is: "+this.cid);
        //console.log("Parent id is: "+super.pid);
        console.log(super.getPid());
        super.getPid();
        super.getParentIncome();
        console.log("Child income is $70000");
        
    }        
        
    
}

//object
// let p1=new Parent();
// p1.getParentIncome();

let c1=new Child();
c1.getChildIncome();