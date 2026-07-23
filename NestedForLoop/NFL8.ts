

let h : string = "";
    for(let r : number = 1 ; r <= 4 ; r++)  //rows
    {
        
      for(let c : number =1 ; c <= 11; c++)  //columns
        {
           h += r +"   ";
        }
          
        h += "\n";   //moves to next line
   }

    console.log(h);