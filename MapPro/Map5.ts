

let K = new Map();


K.set(34 , "King");
K.set(5432, 6423);
K.set("hai", "hello");
K.set(true, false);
K.set("Raju", 6423);
K.set(452, "9955");
K.set(true, "Queen");
K.set("Sound", "King");
K.set("office", "Wipro");

console.log(K);

K.delete(452);

console.log(K);

console.log("The Number of Elements in the given map is : " +K.size);

K.clear()

console.log(K);




