//2.map(): transform the array elements
//Calls a defined callback function on each element of an array, 
// and returns an array that contains the results.

let city = ["Pune", "Mumbai", "Nashik"];

//convert every element into lowecase

let finalcity = city.map(cname=>{
                              console.log(cname.toLowerCase())
                              return cname.toLowerCase();
                                })

//=============================================================================

console.log("********************************");

let fcity = city.map(cname=>cname.toLowerCase());
console.log(fcity);

console.log("********************************");

let footerLinks=["AboutUs","Help","PrivacyPolicy"];
console.log(footerLinks);

//scenario: define these links are design for Amazon

let allliks = footerLinks.map(link=>"Amazon " +link);
console.log(allliks);

console.log("**********************");

let a = [10,20,30,40];

let mul = a.map(num=>"Square of num : "+(num*num));
console.log(mul);

console.log("*****************************")

let b = ["Vijay",102,"Nikam"]

let bname = b.map(obj=>"Datatype of b : "+(typeof obj));
console.log(bname);

b.forEach(obj=>
{
    console.log(obj);
}
)

console.log("**********************");

const users = [
  { id: 1, name: "Vijay" },
  { id: 2, name: "Rahul" }
];

const names = users.map(user => user.name);

console.log(names);

console.log("*********************************")

const items = ["A", "B", "C"];

const result = items.map((item, index) => 
    {
            return `${index}: ${item}`;
    });

console.log(result);




