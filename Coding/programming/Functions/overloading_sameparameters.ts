// Step1: write the signature of functions. [Function without have body is called Signature]
// Step2: Implement the function.
// Step3: Calling the Function.

//Different Parameter Types


//1. Signature
function getInfo(id:number):string;
function getInfo(name:string):string;

//2. Implementation

function getInfo(result:number|string):string
{
 if(typeof result=== "number"){
return `User Id is  ${result}`
 }
 else
    return `User name is  ${result}`

}

//3. Calling
console.log(getInfo(3));

