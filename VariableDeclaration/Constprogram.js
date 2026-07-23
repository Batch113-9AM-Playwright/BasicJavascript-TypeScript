

const myfav = "The Rock"; //declared

console.log(myfav);  //The Rock

//myfav = "Cricket";  //re-assignment
//console.log(myfav);  //TypeError: Assignment to constant variable

//const myfav = "Cricket"; //re-declaration
//console.log(myfav);  //SyntaxError: Identifier 'myfav' has already been declared

{
    console.log(myfav); //The Rock  //accessing outside of data into inside of a block
    const mynum = 7039;
    console.log(mynum);   //accessing inside of data into inside of a block
}

 //console.log(mynum);   //ReferenceError: mynum is not defined


