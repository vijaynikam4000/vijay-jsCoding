/*
String is Prdefined Immutable Object and primitive data type in Js
-String is collection of characters
-Strings are immutable and once value declare we cannot modify value of
string ,if value modified then internally in JsEngine string creates new address/object

{'J','a','y}
 0   1   2

 property
------------------
length 

 Methods
 ----------------
1. inclues()
2. toUpperCase()
3. toLowerCase()
4. trim()
6. chatAt()
7. indexOf()
8. replace()
9. startswith()
10. endsWith()
11. replace()
12. split()
*/

let a = "Java Script";

console.log("Data Type of a : "+(typeof a));

//include

console.log(a.includes("Java")); // True
console.log(a.includes("va"));// True


let name = "vijay";
console.log(name[0]);//v
name = name+"Nikam";
console.log(name);

console.log("**************************");

//Equality between String
let s1="Hello";
let s2="Hello";
let s3="hello";
console.log(s1 === s2);//true
console.log(s1 === s3);//false

console.log("*********************");

//length Property

let b ="Hello All";

console.log("Length of b : "+b.length);

console.log("**************************");

//toUpperCase and toLowerCase

console.log(b.toUpperCase(b));
console.log(b.toLowerCase(b));

//trim(): ignore white space from before and after the string

let c = "  Vijay Nikam   ";
console.log(c);
console.log(c.trim());

//includes: partial match
let info="Playwright is webui and api testing framework";
console.log(info.includes("is"))//true
console.log(info.includes("Webui")) // False JS lang is case sensitive
console.log(info.includes("webui"))//True

console.log("***********************");

//startswith(prefix)  endsWith(suffix)

let color = "Red is color which is in traffice signal to indicate stop sign";

console.log(color.startsWith("Red"));//True
console.log(color.startsWith("b"))//false

console.log(color.endsWith("sign"))//true
console.log(color.endsWith("stop"))// false

//chatAt(index):As per the index we can retrive character from string
//Returns the character at the specified index.

let y = "Google";
console.log(y.charAt(3));//g
console.log(y.charAt(8)); // no output

console.log("**************************");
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

let so = ss4.indexOf("e",fo+1);
console.log(so);

// Third Occurance

let to = ss4.indexOf("e", so+1);
console.log(to);

console.log(ss4.indexOf('e',2));//index return for second number e which is in sentance 
// This way also we can search index number of repeated char.

console.log("***********************************");

//lastIndexOf(): return last index occurrence for string/char

console.log(ss4.lastIndexOf("e")); //23

console.log("*******************************");
//How to count number of occurrence for any character?: e

let ss5="Selenium WebDriver is webUi automation tool";

let count=0;
for(let i=0;i<ss5.length;i++)
{
    let ch=ss5.charAt(i);
    if(ch === 'e')
    {
        count = count+1;
    }
}
console.log("Total number of charcter e are: "+count);

console.log("***********************************");

//replace()

let sentence="Automation Testing is important and Automation Testing with modern tool is more important";



