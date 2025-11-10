// Node.js version using readline for input
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("لطفاً ارتفاع مثلث (یک عدد صحیح) را وارد کنید: ", (nInput) => {
    const n = parseInt(nInput);
    
    if (isNaN(n) || n <= 0) {
        console.log("لطفاً یک عدد صحیح مثبت وارد کنید!");
    } else {
        console.log("\nمثلث شما:\n");
        for (let i = 1; i <= n; i++) {
            let rowPattern = "";
            for (let j = 1; j <= i; j++) {
                rowPattern += "*";
            }
            console.log(rowPattern);
        }
    }
    
    rl.close();
});