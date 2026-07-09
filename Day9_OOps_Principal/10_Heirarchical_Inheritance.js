class Vehical
{
    breakFeature()
    {
        console.log("Vehical...break()");
        
    }
}

class Car extends Vehical
{

    price()
    {
        console.log("Car.....1L");
        
    }

    start()
    {
        console.log("Car.....start()");
        
    }

    refule()
    {
        console.log("Car.......refule()");
        
    }

    stop()
    {
        console.log("Car.....stop()");
        
    }

}

class BMW extends Car//single level inheritance
{

autoEngine()
{
    console.log("BMW.......autoEngine()");
    
}

price()
{
    console.log("BWM.....50L");
    
}

}

class Audi extends Car //Hierarchical inheritance
{
    autoGear()
    {
        console.log("Audi....autoGear()");
        super.breakFeature();
    }

    price()
    {
        console.log("Audi....60L");
        
    }
}

let c1=new Car();
c1.refule();//individual 
c1.start();//individual 
c1.stop();//individual 
c1.breakFeature();//inherited
c1.price();
console.log("================");

//Object of Child
let b1=new BMW();
b1.autoEngine();//individual
b1.start();//Inherited
b1.refule();//Inherited
b1.stop();//Inherited
b1.breakFeature();//inherited
b1.price();

console.log("--------------------");

let a1=new Audi();
a1.autoGear();//individaual
a1.start();//Inherited
a1.refule();//Inherited
a1.stop();//Inherited
a1.breakFeature();////inherited
a1.price();