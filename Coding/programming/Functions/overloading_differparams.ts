//Signature

function test(a:number,b:number):number;
function test(a:number,b:number,c:number):number;

//Implementation

function test(a:number,b:number,c ?:number):number{


    if (c!==undefined){

        return a+b+c;
    }
    else
{
    return a+b;
}

}



//Calling
console.log(test(10,20))
console.log(test(10,20,30))