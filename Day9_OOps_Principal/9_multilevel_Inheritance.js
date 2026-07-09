class RBI
{
     Rule()
     {
        console.log("Follow credit limt as per my guideline..")
     }
}

class SBI extends RBI
{
    services()
    {
       console.log("SBI follow RBI rules and services...")
    }
}

class HDFC extends SBI
{
     Add()
     {
        console.log("HDFC follow SBI rules..");
     }
}

//==============================================================================

let a = new RBI();
a.Rule();

console.log("***************************");

let b = new SBI();
b.Rule();
b.services();

console.log("***************************");

let c = new HDFC();
c.Rule();
c.services();
c.Add();