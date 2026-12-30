//Constructor Overloading

class Calculator{

    constructor(); //Defualt Constructor
    constructor(a:number,b:number)//Parameterized Constructor


    constructor(a?:number,b?:number){
if(a!==undefined && b!==undefined){
    console.log("Sum of two numbers: ", (a+b))
}
else{
    console.log("Defualt Constructor is called ....")
}

    }

}

    let obj3=new Calculator();
    let obj4=new Calculator(10,20);



