function voterAge() : Promise<string>     //here Promise is a returntype  --> user defined promise
{
    return new Promise((resolve , reject)=>
    {
        let age : number = 11;
        if(age >= 18)
        {
            resolve("You can OPTED for Vote");
        }
        else
        {
            reject("Youa are the TEENAGER") 
        }
    })
}

 
async function ageCheck(): Promise<void>    //async function to handle promise
{
    const voting : string = await voterAge();
    console.log(voting);
}

ageCheck();