//'use strict';

const original = {
    name: 'Anna',
    settings: { theme: 'light' },
};

const a = original;                     // to ta sama tozsamosc
const b = { ...original };              // plytka kopia (zagniezdzone obiekty sa wspoldzielone)
const c = structuredClone(original);    // kopia zagniezdzen
//Object.freeze(original);
//original.name = 'Nowy'; TypeError: Cannot assign to read only property 'name' of object '#<Object>'
original.settings.theme = 'red'; // to przechodzi 
a.name = "Jan";
//original.name = 'Jacek'; to jest w porzadku
//original = {}; blad TypeError: Assignment to constant variable.
b.settings.theme = "dark";
c.settings.theme = "blue";
console.log(original, b, c);
console.log(original === a);
console.log(original.settings === b.settings);
console.log(original.setting === c.settings);

function changeTheme(user, theme) {
    return {
        ...user,
        settings : { ...user.settings, theme }
    };
}

const user = { name: "Anna", settings: { theme: "light", lang: "pl" } };
const updated = changeTheme(user, "dark");

console.log(user.settings.theme);        // light (oryginał bez zmian)
console.log(updated.settings.theme);     // dark
console.log(user === updated);           // false
console.log(user.settings === updated.settings); // false