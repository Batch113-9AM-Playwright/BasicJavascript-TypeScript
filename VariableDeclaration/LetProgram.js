

let mycar = "I20";  //declaration

console.log(mycar);  

mycar = "Petrol";  //re-assignment

console.log(mycar);  //petrol

//let mycar = 8760;  //re-declartion
//console.log(mycar);   //SyntaxError: Identifier 'mycar' has already been declared

{
    console.log(mycar); //accessingg outside into inside of a block  //petrol
    let mybike = "Pulsar";
    console.log(mybike);  //Pulsar   //accessingg inside into inside of a block 
}

//console.log(mybike);  //ReferenceError: mybike is not defined 


