function main(input) {

    const ch = input.trim().split("");

    for (let i = 0; i < ch.length; i++) {
        
        if (i % 3 === 2) {
            ch[i] = ch[i].toUpperCase();
        } else {
            ch[i] = ch[i].toLowerCase();
        }
    }

    console.log(ch.join(""));
}

process.stdin.on('data', (chunk) => {
    main(chunk.toString());
});