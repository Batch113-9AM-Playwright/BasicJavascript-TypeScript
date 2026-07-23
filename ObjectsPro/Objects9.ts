
interface king      //rough data
{
    kingage : number,
    kingname : string,
    kingFood : string
}

interface queen      //rough data
{
    queenage : number,
    queenname : string,
    queenFood : string
}

let kingdata : king =
{
    kingage : 32,
    kingname : "Devdas",
    kingFood : "Drinking"
}

let queendata : queen =
{
    queenage : 28,
    queenname : "Parvathi",
    queenFood : "Biryani"
}

let KingQueen = {...kingdata, ...queendata};

console.log(KingQueen)
