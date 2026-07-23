
interface state      //rough data
{
    stateid : number,
    statecode : string,
    statename : string,
    statepop : number,
    isStateNorth : boolean,
    stateDistricts : object
}

let statedata : state =       //conccrete object data
{
    stateid : 34,
    statecode : "BR",
    statename : "Bihar",
    statepop : 5678,
    isStateNorth : true,
    stateDistricts : [{d1name : "Saran"} , {d2name : "	Purnia"}]     //array in an object
            
}
console.log(statedata.stateDistricts[1]);



