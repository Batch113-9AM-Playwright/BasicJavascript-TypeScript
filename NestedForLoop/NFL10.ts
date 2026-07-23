

let h : string = "";
    for(let r : number = 1 ; r <= 6 ; r++)  //rows
    {
        
      for(let c : number =1 ; c <= r; c++)  //columns
        {
           h += r+"   ";
        }
          
        h += "\n";   //moves to next line
   }

    console.log(h);