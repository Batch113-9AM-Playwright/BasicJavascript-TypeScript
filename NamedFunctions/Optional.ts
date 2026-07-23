

function mydata(myname : string , myaadhar? : number) : void
{
    if(myaadhar == undefined)   //check condition where you provide aadhar or not..?
    {
        console.log("Here My name only is : " +myname);
    }
    else
    {
        console.log("I am in bank and my name is : " +myname +" , My aadhar number is : " +myaadhar) 
    }
}

mydata("Uday Kumar");
mydata("Jhansi Rani", 6789123456);



