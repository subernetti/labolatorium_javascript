console.log(5 + "2"); // Dodawanie lub laczenie napisow.
console.log(5 - "2");
console.log(false == 0);
console.log(false === 0);
console.log(Boolean("false"));
console.log(Boolean([]));
console.log(typeof null);
console.log(0 || 100);
console.log(0 ?? 100);
// Dane z formularza zamowienia.
const form = { price: "abc", quantity: "2", delivery: "15" };

// dzieki temu wyswietli sie poprawna koncowa suma
const price = Number(form.price);
const quantity = Number(form.quantity);
const delivery = Number(form.delivery);

const total = price * quantity + delivery;
console.log( total, typeof total );

// wykreycie nieprawidlowej wartosci
if (!Number.isFinite(total)) {
    console.log("Nieprawidlowe dane w formularzu.");
} else {
    console.log(total);
}


console.log("Wyniki dla symbolu || : ")
console.log(0 || 100)
console.log("" || 100)
console.log(null || 100)
console.log(undefined || 100)

console.log("Wyniki dla symbolu ?? : ")
console.log(0 ?? 100)
console.log("" ?? 100)
console.log(null ?? 100)
console.log(undefined ?? 100)

