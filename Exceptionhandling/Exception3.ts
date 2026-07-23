

let a : number = 84;
let b : number = 73;

try
{
let K = new Array(2.3);
console.log("The Number of elements can be storred into Arrray is : " +K.length);
}
catch(gettingerror)
{
    console.log("Array length should be POSITIVE INTERGER values only")  //user defined print the exception
}


console.log("The Sum of A and B is : " +(a+b));
