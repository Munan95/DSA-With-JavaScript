function main(input) {

    const ch = input.trim().split("");
    let j = 2;

    for (let i = 0; i < ch.length; i++) {
        if (j == i) {
            ch[i] = ch[i].toUpperCase();
            j += 3;
        } else {
            ch[i] = ch[i].toLowerCase();
        }
    }
    
    console.log(ch.join(""));
}

process.stdin.on('data', (chunk) => {
    main(chunk.toString());
});