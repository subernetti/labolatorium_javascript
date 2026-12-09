/* let x = 10;
function readX() {
    console.log("read", x);
}
function outer() {
    let x = 20;
    function inner() {
        let x = 30;
        readX();
        console.log("inner", x);
        // Wypisz aktywne wywolania funkcji
        console.trace("stack");
    }
    inner();
    console.log("outer", x);
}
outer();
console.log("module", x); */

let x = 10;

function outer() {
    function readX() {
        console.log("read", x);
    }
    let x = 20;
    function inner() {
        readX();
        console.log("inner", x);
        // Wypisz aktywne wywolania funkcji
        console.trace("stack");
    }
    console.log("komunikat pierwszy");
    inner();
    console.log("komunikat drugi");
    console.log("outer", x);
}
outer();
console.log("module", x);