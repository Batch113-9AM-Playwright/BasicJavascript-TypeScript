
function playerName(name : string) : void
{
    console.log(name);   //prints name with strind data type
}

playerName("Kohli");  //function with string parameter datatype

function playerPlay(game : (name : string) => void) : void
{
    game("Cricket");  //calls function with string datatype
}

playerPlay(playerName);  //fucntions with function datatype
