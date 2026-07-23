

let h : string = "";
    for(let r : number = 1 ; r <= 8 ; r++)  //rows
    {
        
      for(let c : number =1 ; c <= r; c++)  //columns
        {
           h += c+"   ";
        }
          
        h += "\n";   //moves to next line
   }

    console.log(h);