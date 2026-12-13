"use strict"; // Tryb scisly: m. in. brak domyslnego global this
const app = {
    clicks: 0,
    handleClick() {
        this.clicks++;
    }
};
function simulateEvent(callback) {
    // Wywolanie bez obiektu przed nazwa funkcji
    callback();
    callback();
}
app.handleClick();
console.log(app.clicks);
/* try {
    simulateEvent(app.handleClick);
} catch (error) {
    console.log(error.name);
}  */
simulateEvent(app.handleClick.bind(app));
simulateEvent(() => app.handleClick());
console.log(app.clicks);

const other = {clicks: 10};
app.handleClick.call(other);
console.log(other.clicks, app.clicks);