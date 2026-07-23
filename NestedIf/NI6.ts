
let a : number = 81;
let b : number = 47;
let c : number = 62;

if(a > c)  //--> 1
{
    console.log("Sky is Blue");   //  if1
    if(b < c)   //--> 2
    {
        console.log("Rainbow has 7 colors")   //  if2
        if(a < b)  //--> 3
        {
            console.log("Cat says Moew")  //if3
        }
        else  if(7 == 7) 
        {
            console.log("Fish Swims")
        }
        console.log("Cow says MOO MOO")   //  //if2
    }
    console.log("Dog is the PET Animal")   //  if1
}
