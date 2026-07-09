

export class studentData 
{
  id;
  name;
  #marks=200;

  constructor(id, name)
  {
    this.id=id;
    this.name=name;
  }

  display()
  {
    console.log("Id is : "+this.id);
    console.log("Name is : "+this.name);
  }

// Setter
  SetStudentMarks(mark)
  {
    this.#marks=mark;
  }

//Getter
  getStudentMarks()
  {
    return this.#marks;
  }

}

let y =new studentData(101,"Vijay")
y.display();
// let pr= y.#marks=300; // outside class we can not call private data
// console.log(pr);// so that we use getter and setter method to fetch the private data








