// some(): At least one element should satisfy the condition

let some1: number[] = [1, 3, 5, 7, 9];

let output = some1.some(a => a % 2 == 0);

console.log("Some Output: " + output);


// every(): Every element in an array should satisfy the condition

let output1 = some1.every(a => a % 2 != 0);

console.log("Every Output: " + output1);