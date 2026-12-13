function createCounter(startValue = 0) {
    let count = startValue;
    // Zwracamy funkcje, a nie wynik jej wywolania
    return function() {
        count++;
        return count;
    };
}

const a = createCounter(2);
const b = createCounter(2);
const c = a;
console.log(a(), b(), a(), c(), b());
