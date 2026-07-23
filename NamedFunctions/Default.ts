

function mydata(myname : string , myage : number , bankoffer : string = "As Seniour citizen 10% ROI") : void
{
    if(myage > 60)   //check condition where age is more than 60
    {
        console.log("With your name " +myname +" , With respect to age : " +myage +" , offer is " +bankoffer);
    }
    else
    {
        console.log("Not eligible to get 10% ROI") 
    }
}

mydata("Yogesh", 633);
mydata("Srujan", 12);




