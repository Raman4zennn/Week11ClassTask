// ===== JavaScript Basic Programs =====

// 1. Display name, age, address and college name
let name = "Raman Khadka";
let age = 20; 
let address = "Lalitpur, Nepal";
let college = "Patan College for Professional Studies";

console.log("----- 1. Personal Details -----");
console.log("Name: " + name);
console.log("Age: " + age);
console.log("Address: " + address);
console.log("College: " + college);

// 2. Sum, difference, product and division of two numbers
let a = 20;
let b = 5;

console.log("\n----- 2. Arithmetic Operations -----");
console.log("Sum: " + (a + b));
console.log("Difference: " + (a - b));
console.log("Product: " + (a * b));
console.log("Division: " + (a / b));

// 3. Check whether a number is positive, negative or zero
let num = -7;

console.log("\n----- 3. Positive, Negative or Zero -----");
if (num > 0) {
    console.log(num + " is positive");
} else if (num < 0) {
    console.log(num + " is negative");
} else {
    console.log("The number is zero");
}

// 4. Largest among three numbers
let x = 45;
let y = 78;
let z = 23;
let largest;

if (x >= y && x >= z) {
    largest = x;
} else if (y >= x && y >= z) {
    largest = y;
} else {
    largest = z;
}

console.log("\n----- 4. Largest of Three Numbers -----");
console.log("The largest number is " + largest);

// 5. Display grade based on marks
let marks = 72;
let grade;

if (marks >= 80) {
    grade = "A";
} else if (marks >= 70) {
    grade = "B";
} else if (marks >= 60) {
    grade = "C";
} else if (marks >= 50) {
    grade = "D";
} else {
    grade = "F";
}

console.log("\n----- 5. Grade -----");
console.log("Marks: " + marks + ", Grade: " + grade);

// 6. Display numbers from 1 to 100
console.log("\n----- 6. Numbers from 1 to 100 -----");
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// 7. Display all even numbers between 1 and 50
console.log("\n----- 7. Even Numbers from 1 to 50 -----");
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 8. Multiplication table of a given number
let tableNumber = 7;

console.log("\n----- 8. Multiplication Table of " + tableNumber + " -----");
for (let i = 1; i <= 10; i++) {
    console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
}

// 9. Sum of numbers from 1 to 100
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum = sum + i;
}

console.log("\n----- 9. Sum of 1 to 100 -----");
console.log("Sum = " + sum);