const library = [
    ["The lord of the rings","The hobbit",'The silmarillion'],
    ["Inception","The dark knight","Interstellar"],
    ["Dune","Foundation","Hyperion"]
];
console.log("\nAccessing elements with number");
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);
console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);
console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);
console.log("\nAccessing elements with Variables");
let row = 1;
let item = 2;
console.log(library[row][item]);
row = 0;
item = 1;
console.log(library[row][item]);   
row = 2;
item = 0;
console.log(library[row][item]);
console.log("\nItems on the second shelf:");
const secondShelf = 1;
for (let i = 0; i < library[secondShelf].length; i++) {
    console.log(library[secondShelf][i]);
}