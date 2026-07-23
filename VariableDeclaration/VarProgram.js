

var  mycar = "Brezza";  //declaration
console.log(mycar)   //brezza


mycar = 9553;  //re-assignment 
console.log(mycar);  //9553

var mycar = "Red and Black";  //re-declaration
console.log(mycar);  //red and black

{
    console.log(mycar);   //red and black  //outside of block accessing inside of a block
    var season = "Rainy";  
    console.log(season); //inside of a block accessing inside of a block  //Rainy

}

console.log(season) ; //inside of a block accessing outside of a block  //Rainy



