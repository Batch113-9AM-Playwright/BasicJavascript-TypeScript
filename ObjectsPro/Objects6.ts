
interface state      //rough data
{
    stateid : number,
    statecode : string,
    statename : string,
    statepop : number,
    isStateNorth : boolean,
    stateDistricts :       //sub object
        {
            districtCount : number,
            districtLan : string
        }
}

let statedata : state =       //conccrete object data
{
    stateid : 34,
    statecode : "BR",
    statename : "Bihar",
    statepop : 5678,
    isStateNorth : true,
    stateDistricts :
            {
                districtCount : 38,
                 districtLan : "Hindi"
            }   
}


console.log("statepop" in statedata); //exists or not ---> true
console.log("STATEPOP" in statedata); //exists or not ---> false



