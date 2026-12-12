const user = { id: 1 };
const key2 = Symbol("id");

user.key2 = "A";   
user[key2] = "B";  

console.log(user);

console.log(user.key2);
console.log(user[key2]);


function add(a,b){return a + b;}

console.log(add(1,2));
console.log(typeof add);
console.log(typeof add());
console.log(add());
console.log(typeof add(1,2));

const array = [1,2,3];

console.log(Array.isArray(array));