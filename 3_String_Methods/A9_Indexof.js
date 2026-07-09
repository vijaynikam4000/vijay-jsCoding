
//indexOf('string/char'):returns index number of given character
//Returns the position of the first occurrence of a substring, or -1 if it is not present.


let ss4="Selenium WebDriver is webUi automation tool";

console.log(ss4.indexOf("S"));// 0
console.log(ss4.indexOf("1")); // -1

// First Occurance
console.log(ss4.indexOf("e")); // it will take first e index which is come first

// Second Occurance

let fo = ss4.indexOf("e");
console.log(fo);

let so = ss4.indexOf("e",fo+1); // or  ss4.indexOf("e",2);
console.log(so);

// Third Occurance

let to = ss4.indexOf("e", so+1); // // or  ss4.indexOf("e",3);
console.log(to);

console.log(ss4.indexOf('e',2));//index return for second number e which is in sentance 
// This way also we can search index number of repeated char.

console.log("***********************************");

//lastIndexOf(): return last index occurrence for string/char

console.log(ss4.lastIndexOf("e")); //23