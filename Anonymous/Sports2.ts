
function playerName(name : string) : void
{
    console.log(name);   //prints name with strind data type
}
function stdName(name : string) : void
{
    console.log(name);   //prints name with strind data type
}

function playerPlay(game : (name : string) => void) : void   //---> function(without name) under another function (with name)
{
    game("Cricket");  //calls function with string datatype
}

playerPlay(playerName);  //fucntions with function datatype
playerPlay(stdName); 