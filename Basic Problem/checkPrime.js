function main(input) {

    const n = Number(input);

    if (n < 2) {
        console.log(`${n} is not a prime number.`);
        return;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i == 0) {
            console.log(`${n} is not a prime number.`);
            return;
        }

    }

    console.log(`${n} is a prime number.`);

}

//input:13
//13 is a prime number.

process.stdin.on('data', (chunk) => {
    main(chunk.toString());
});