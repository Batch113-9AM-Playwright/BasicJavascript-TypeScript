

let D : string = "My Bike Number is : 1234 and engine number is 78$&@12&)(YAT";

let E : string = D.replace(/[0-9]/g, ""); //removes number

let F : string = D.replace(/[^0-9]/g, "");  //prints only numbers



console.log(E)
console.log(F)



