/*
How to read single property from object
1. dot(.) notation
2. bracket [] notation


ObjectName.key
objectName['Key']
*/

let person={
    fname:"Sarang",
    age:25,
    address:"Pune",
    isEmployee: true
};
console.log(person);
console.log("****************");

// By Using dot(.) == ObjectName.key

console.log("Age of person is : "+person.age);

// By using ['key'] == objectName['Key']

console.log("address of person is : "+person['address']);

