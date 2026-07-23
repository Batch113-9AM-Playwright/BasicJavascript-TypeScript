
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


console.log(Object.keys(statedata));   //getting keys
console.log(Object.values(statedata));   //getting values

console.log(Object.entries(statedata));  //getting key and value pair

