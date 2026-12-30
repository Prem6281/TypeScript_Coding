//map- Creates the new array with the result of  calling the function on every element of an array.
//New array size is also same

//Get Multiplication of each number in an array

let num:number[]=[1,2,3,4,5];

let store=num.map(function(element){
    return (element*2)
});

console.log(store)

//arrow function

let double=num.map((a)=>a*3);
console.log(double)

