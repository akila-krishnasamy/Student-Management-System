// console.log("hello");
// setTimeout(() => {
//     console.log("Everyone");
// }, 5000);
// console.log("Welcome");
const data = new Promise((resolve, reject) => {
    const a = false;
    if (a) {
        resolve("Promise resolved");
    } else {
        reject("Promise rejected");
    }
})
data.then(() => {
    console.log("Success");
}).catch(() => {
    console.log("Error");
});
