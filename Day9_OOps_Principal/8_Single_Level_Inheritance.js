class a
{
    num1;
    num2;
    show()
    {
        console.log("This is parent class method");

    }
}

class b extends a
{
    display()
    {
        console.log("This is child class methods ....");

    }
}

// Object

// Pareent class obj and parent class ref == access only parent class properties and method

let y = new a();
y.show();
y.num1=10;
console.log(y.num1);
y.num2=300;
console.log(y.num2)

console.log("*************************");
// y.display(); == TypeError: y.display is not a function

//==========================================================================

let v = new b(); // child class obj and child class ref
let ad=v.num1=10;
let ad2=v.num2=30;
console.log(ad+ad2);

console.log("***************************");

v.show();
v.display();

