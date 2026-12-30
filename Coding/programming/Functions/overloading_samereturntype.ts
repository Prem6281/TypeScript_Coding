function greet(name:string):string;
function greet(age:number):string;
function greet(isMarried:boolean):string;


function greet(value:string|number|boolean):string
{

    if(typeof value === "string"){

        return `Hello ${value}`
    }

else if(typeof value =="number"){

    return `age is ${value}`
}

else {

let res:string=value ?"married":"Unmarried";
return res;

}

}

console.log(greet("prem chand"));
console.log(greet(26));
console.log(greet(false))
