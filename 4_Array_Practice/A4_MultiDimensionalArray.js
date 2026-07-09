
// Literal Way 

let fd = [
          [101, "Vijay"],
          [102, "Nashik"],
          [103, "Nikam"]
         ];

console.log("Length of Row : "+fd.length);
console.log("Lenth of Coloum is : "+fd[0].length);

console.log(fd[0][0]);
console.log(fd[0][1]);
console.log(fd[0][5]); // Wrong Index == Undefined

console.log(fd);