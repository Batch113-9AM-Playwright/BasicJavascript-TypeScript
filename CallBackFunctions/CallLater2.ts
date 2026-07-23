

function countPlease()
{
    let p : number = 0;
    for(let h : number = 1 ; h <= 9457623132 ; h++)
    {
                p++;
    }

    console.log("The Given for loop executes for : " +p)

}

let a : number = 15;
let b : number = 62;
setTimeout(() : void => {   //making this function as callback to call later part
    countPlease()
})

console.log("The Sum of A and B is : " +(a+b));
