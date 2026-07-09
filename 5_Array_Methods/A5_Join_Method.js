//join():Adds all the elements of an array into a string, 
// separated by the specified separator string.


let arr = ["Vijay is my bestfriend and he is living in nashik", "102", 10.25];
console.log(arr);
console.log("Length of array : "+arr.length);

console.log("************************");

let d = arr.join();
console.log(d);
console.log(typeof d);

console.log("**********************")

let words=["Hello","all","welcome","to","learn","Array"];
console.log(words);//[ 'Hello', 'all', 'welcome', 'to', 'learn', 'Array' ]

let obj = words.join(" ");
console.log(obj);