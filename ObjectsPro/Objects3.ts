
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

statedata.area = 45392;  //adding data in object
statedata.stateDistricts.femaaleCount = 2345;  //adding data in subobject


console.log(statedata);
console.log(statedata.stateDistricts);




