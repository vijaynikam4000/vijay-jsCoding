
/*
Constructor function is special function which used to create
and initialize object

*/
function add() // Normal function declare by small letter
{

}

console.log("*****************************")

function Employee(id, name)  //this is construction function and it's always declare by capital letter
{
  this.id=id;
   this.name=name;

this.getdata=()=>
{
   console.log(this.id);
   console.log(this.name);
}

}

let a = new Employee(10, "Vijay");
a.getdata();