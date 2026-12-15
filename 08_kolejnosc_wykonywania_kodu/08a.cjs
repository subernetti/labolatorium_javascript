console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
queueMicrotask(() => console.log("D"));
const start = performance.now()
while (performance.now() - start < 1000) {};
console.log("E");