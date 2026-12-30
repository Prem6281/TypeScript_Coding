let names:string[]=["prem","chand","surya","sids","farm"]


//Length of an Array
console.log("Size of an Array: " +names.length)

//Printing the data in an array using loops
for (let i:number=0; i<names.length;i++){

    console.log("in Index= " +i  +" :" +names[i])
}

console.log(".....................................................................................")

//Iterating the loop using "for...in" [Indexes]
for(let i in names){

console.log("Using for..in loop: " +names[i])

}

console.log(".....................................................................................")


//Iterating the loop using "for...in" [values]


for(let value of names){

console.log("mixed values: " +value)

}

