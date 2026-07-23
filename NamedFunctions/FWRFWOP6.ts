

function calculate() : number  
{
    let a : number = 73;
    let b : number = 22;
    let R : string = "We are Good";
    console.log("The Sum of A and B is : " +(a+b))
    return a-b;
    //return b;   //Unreachable code detected
}
let c : number = 92;
console.log("The Student total marks " +(calculate()+c));  //first function calls , second it returns the value
