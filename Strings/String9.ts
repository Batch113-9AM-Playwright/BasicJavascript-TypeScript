

let D : string = "My Bike Number is : 1234 and engine number is 78$&@12&)(YAT";

let E : string = D.replace(/[a-zA-Z]/g, ""); //removes alphabets
let F : string = D.replace(/[^a-zA-Z]/g, "");  //only alphabets


console.log(E)
console.log(F);




