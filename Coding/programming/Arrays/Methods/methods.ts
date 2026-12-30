
// Push - Add elements at the end of an array
let numbers: number[] = [10, 20, 30, 40];

numbers.push(11, 12);
console.log("After Push: " + numbers);


// Pop - Remove the last element from an array
numbers.pop();
console.log("After Pop: " + numbers);


// Shift - Remove the first element from an array
numbers.shift();
console.log("After Shift: " + numbers);


// Unshift - Add elements at the beginning of an array
numbers.unshift(8, 9);
console.log("After Unshift: " + numbers);


// Concat - Combine two or more arrays
let combinedArray = numbers.concat([15, 16], [19, 10]);
console.log("After Concatenating: " + combinedArray);


// Slice - Extract a section of an array (does not modify original)
let extractedArray = numbers.slice(0, 4);
console.log("After Slice: " + extractedArray);
console.log("Original Array after Slice: " + numbers);


// Splice - Remove elements from an array
console.log("Before Splice: " + numbers);

let removeElements = numbers.splice(1, 2);
console.log("Removed Elements using Splice: " + removeElements);
console.log("After Removing Elements: " + numbers);


// Splice - Add elements into an array
let addElements = numbers.splice(0, 0, 999, 888);
console.log("After Adding Elements using Splice: " + numbers);


// Splice - Replace existing elements
let deletion = numbers.splice(1, 2, 33, 44);
console.log("Removed Elements during Replacement: " + deletion);
console.log("After Replacing Elements using Splice: " + numbers);


// IndexOf - Find the index of an element (returns -1 if not found)
console.log("Index of 999: " + numbers.indexOf(999));
console.log("Index of 40 after index 2: " + numbers.indexOf(40, 2));


// Includes - Check whether an element exists
let array1: number[] = [10, 20, 30, 40, 50];

console.log("Includes 40: " + array1.includes(40, 2));
console.log("Includes 100: " + array1.includes(100));


// ToString - Convert an array into a string
let numberToString = array1.toString();
console.log("Converted Array to String: " + numberToString);


// ToString - Convert a character array into a string
let char: string[] = ['p', 'r', 'e', 'm'];

let str = char.toString();
console.log("Character Array to String: " + str);
