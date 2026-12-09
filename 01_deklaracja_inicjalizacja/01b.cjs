// Deklarracja funkcji i funkcja przypisana do zmiennej
first();
try { second(); } catch (e) { console.log(e.name); }
function first() { console.log("first"); }
var second = () => { console.log("second"); } // tutaj TypeError, dla let oraz const ReferenceError
second();