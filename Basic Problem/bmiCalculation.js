function main(input) {
    const [h, w] = input.split(/\s+/).map(Number);
    const bmi = w / (h * h);
    console.log(`BMI: ${bmi.toFixed(2)}`);
    if (bmi < 18.5) {
        console.log("Underweight");
    } else if (bmi >= 18.5 && bmi < 25.0) {
        console.log("Normal weight");
    } else if (bmi >= 25.0 && bmi < 30.0) {
        console.log("Overweight");
    } else {
        console.log("Obese");
    }
}

//1.6 60
// BMI: 23.44
// Normal weight

process.stdin.on('data', (chunk) => {
    main(chunk.toString());
});