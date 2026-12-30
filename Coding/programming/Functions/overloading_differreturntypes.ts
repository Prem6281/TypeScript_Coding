function processInput(input:string):string;
function processInput(input:number):number;


function processInput(input:string | number):string|number{

if (typeof input === "string"){

    return input.toUpperCase();
}
else
{
    return input*2
}
}

console.log(processInput("welcome"));
console.log(processInput(5));