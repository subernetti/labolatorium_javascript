/* // Odczyt przed wykonaniem deklaracji
console.log(a);
var a = 10;
console.log(a);

// try/catch pozawala kontynuowac po bledzie
try {
    console.log(b);
} catch (error) {
    console.log(error.name);
}

let b = 20;
let c;
console.log(b, c); */

// Odczyt przed wykonaniem deklaracji
console.log(a);
let a = 10;
console.log(a);

// try/catch pozawala kontynuowac po bledzie
try {
    console.log(b);
} catch (error) {
    console.log(error.name);
}

let b = 20;
let c;
console.log(b, c);

// Wyskakuje Syntax Error
/* 
let e = 10;
e = 20;
const d = 10;
try { d = 20; } catch (e) { console.log(e.name); } */