

/*What is Garbage Collector
------------------------------
- It is automechanism ,call by Js engine internally for memory management
-GC always monitor Js engine heap memory and heap memory where objects will create 
& stores .
- If any object is noticed as null or no refernce object then that is removed by GC

Which objects are eligible for GC?
-------------------------------------
 1.No reference object
 2.Nul object*/

 
class Employee
{
    id;
    fname;
    profile;
    city;

    constructor(id,fname,profile,city)
    {
        this.id=id;
        this.fname=fname;
        this.profile=profile;
        this.city=city;
    }
}
 console.log("--------------");

//no reference object
new Employee(301,"Kiran","Dev","LA");

//null object
let e3=new Employee(301,"Kiran","Dev","LA");
e3=null;

console.log(e3.city);//TypeError: Cannot read properties of null (reading 'city')
