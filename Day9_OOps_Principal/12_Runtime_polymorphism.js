/*
What is RuntimePolymorphism?
----------------------------------
-To achieve run time polymorphism first two classes must be
in relation like parent and child (IS-A)
-It is called as Method Overriding
-When Classes in relation and we create same name method with
same syntax in parent and child class then child class override parent class
method .

From Child object you will get updated method

*/

class Parent
{
    color()
    {
        console.log("Blue");
        
    }
}

class Child extends Parent
{
    
    color()
    {
        console.log("Yellow");
        
    }

    Show()
    {
        console.log("This is child class..");
    }
}


//Object
//parent class object
let p1=new Parent();
p1.color();//blue


let c1=new Child();
c1.color();//yellow
c1.Show();