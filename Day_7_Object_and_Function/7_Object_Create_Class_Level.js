
class student_data{
 
    id;
    name;
    sal;

    constructor(id,name,sal)
    {
        this.id=id;
        this.name=name;
        this.sal=sal;
    }

    show()
    {
        console.log("Id is : "+this.id);
        console.log("Name Is : " +this.name);
        console.log("Salary is : " +this.sal);
        
        
    }
}

let data = new student_data(101, "Vijay", 25000);
data.show();


//not applicable for class

// let s2=Object.create(StudentData(112,"ssdasd","sdsd","s"));
// s2.getData();