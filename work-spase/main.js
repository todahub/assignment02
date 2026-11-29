const user = { id: 1 };
const key2 = Symbol("id");

user.key2 = "A";   
user[key2] = "B";  

console.log(user);

console.log(user.key2);
console.log(user[key2]);
