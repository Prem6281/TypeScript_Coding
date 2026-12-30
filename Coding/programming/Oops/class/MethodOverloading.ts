
//Method Overloading

class Cal2{
add1(a:number,b:number):number;
add1(a:number,b:number,c:number):number;
add1(a:number,b:number,c?:number):number{

if(c!==undefined){

    return a+b+c;
}
else{
    return a+b

}

}

}

let addition=new Cal2();

console.log("Three Numbers: ", addition.add1(10,20,30))
console.log("Two Numbers: ", addition.add1(10,20))


