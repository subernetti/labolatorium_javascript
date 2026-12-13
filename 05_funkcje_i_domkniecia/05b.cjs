const functions = [];
for(let i = 0; i < 3; i++) {
    functions.push(() => i); // Zapis funkcji w tablicy
}
for(const fn of functions) {
    console.log(fn());
}
