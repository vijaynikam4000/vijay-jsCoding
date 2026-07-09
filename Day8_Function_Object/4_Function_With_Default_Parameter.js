
//I want result with default data

function test1(name)
{
   console.log("Name is : "+name);
}

test1();    // undefined because there is no any parameter 
test1("Vijay") // Vijay

//But

function test2(name="Sai")
{
    console.log("Name is : "+name)
}

test2();   // Parameter passed in method constructor so that will get..Sai
test2("Nikam") // Nikam

//==================================================================================
