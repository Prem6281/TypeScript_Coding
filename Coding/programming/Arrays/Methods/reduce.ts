//reduce= Applies a function on every element of an array and returns a single value
//Zero is the Optional

let sum:number[]=[1,2,3,4,5];

let addingNum=sum.reduce((a1,b1)=>a1+b1,0);

console.log(addingNum)