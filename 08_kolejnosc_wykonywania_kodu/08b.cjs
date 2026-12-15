function request(id) {
    return new Promise(resolve => {
        setTimeout(() => resolve(id), 500);
    });
}
/* async function main() {
    [1, 2, 3].forEach(async id => {
        console.log(await request(id));
    });
    console.log("Finished");
}
main(); */
async function main() {
  for (const id of [1, 2, 3]) {
    console.log(await request(id));
  }
  console.log("Finished");
}
main();