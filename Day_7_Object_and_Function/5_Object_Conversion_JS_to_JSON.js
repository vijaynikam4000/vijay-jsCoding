/*
In real time we need to convert JSON String into JS Object and viceversa

1.JsObject------>JSON string
stringify()
Converts a JavaScript value to a JavaScript Object Notation (JSON) string.

2.JSON String--->JS Object
parse()
Converts a JavaScript Object Notation (JSON) string into an object.

*/

//#################################################################################

// Note - JSON is return the string
// JSON Declaration
let data = `{
             "name":"Vijay",
             "Id":"102"
}`
console.log(data);
console.log(typeof data)
console.log("*******************");
//###################################################################################

let user={
    id:1001,
    name:"Pooja"
}

console.log(user);
console.log(typeof user);
console.log("*******************");

//Js Object into Json String

let jsToJson = JSON.stringify(user);
console.log(jsToJson);
console.log(typeof jsToJson);

console.log("*************************");
//#################################################################################

// JSON String to JS Object

let requestPayload=`{
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true
}`;

console.log(requestPayload);
console.log(typeof requestPayload);

//JSON string into JS Object
let jsonToJs=JSON.parse(requestPayload);
console.log(jsonToJs);
console.log(typeof jsonToJs);
