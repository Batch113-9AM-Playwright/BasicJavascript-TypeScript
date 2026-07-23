

function stdMarks(...marks : number[]) : void
{
    let sumTotal : number = 0;
    for(let m of marks)
    {
        sumTotal = sumTotal + m;
    }
    console.log(sumTotal);
}

stdMarks(13, 87, 34, 28, 92, 27);

