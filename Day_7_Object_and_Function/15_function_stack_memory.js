
function dev()
{
    console.log("Function development is done!");
    test();
    
}

function test()
{
    console.log("Function testing is done!");
    dev();
    
}

//call
dev();
test();

//RangeError: Maximum call stack size exceeded