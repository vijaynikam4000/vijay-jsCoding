class Test 
{
    login()//0parameter
    {
        console.log("Login with default data....");
        console.log("**************");
    }

    login(un,psw)//2 parameters
    {
        console.log("Login with usrename: "+un+" & Password: "+psw);
        console.log("**************");
    }
    login(un,psw,otp)//3 parameters
    {
        console.log("Login with usrename: "+un+" & Password: "+psw+"& otp: "+otp);
        console.log("**************");
    }

}
//Object
let l1=new Test();
l1.login();                // this is not a overloading here latest method call
l1.login("Jay",'13245');  // 

console.log("=======================");

// function overloading

// function test1()
// {
// console.log("Test1()1......calling");

// }


// //SyntaxError: Identifier 'test1' has already been declared
// function test1()
// {
// console.log("Test1()2......calling");

// }


// test1();