//for each- Excecutes a function for each array element
//Syntax: array.foreach(function(current value, Index, array){});
//Index, array are Optional

//Get index for all the names along with value

let arr:string[]=["prem","chand","sids","farm"]

arr.forEach(function(element,value){

console.log(`${element}`,`${value}`)

});


// Printing the element In the UpperCase

let names:string[]=["prem","chand","sids","farm"];

names.forEach((elements)=>{

    let storing=elements.toUpperCase();

    console.log(storing);


});



