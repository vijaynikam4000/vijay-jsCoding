
class EmployeeData
{
    eid;
    ename;
    #esalary=5000;


    constructor(eid, ename)
    {
      this.eid=eid;
      this.ename=ename
    }

    show()
    {
        console.log("Id is : ", this.eid);
        console.log("Name is : ", this.ename);
    }
}

let da = new EmployeeData(101,"Vijay");
da.show();
//da.#esalary=6000;
// console.log(da.#esalary) == yntaxError: Private field '#esalary' must be declared in an enclosing class


