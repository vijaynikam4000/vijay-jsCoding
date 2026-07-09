console.log("-----arrow Function-----");


//---------------------Without Parameter--------------------------
let test1=()=>
{
   console.log("This is without parameter arrow function..");
}
test1();

//-----------------------with parameter---------------------------

/**
 * 
 * @param {number} a 
 * @param {number} b 
 */

let test2=(a,b)=>
{
    console.log("Addition is : "+(a+b));
}

test2(20,30);

//-----------------------with parameter and return type---------------------------

/**
 * 
 * @param {number} a 
 * @param {number} b 
 */

let test3=(a,b)=>
{
      return a-b
}

let sub = test3(30,10);
console.log("Sunstraction is : "+sub)

//--------------------------Find Even Number--------------------------------------


let test4=num=>{
    if(num%2===0)
    {
        console.log(num+" is even number");
        
    }else{
        console.log(num+" is odd");
        
    }
    
    
}

test4(9);