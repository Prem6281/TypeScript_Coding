interface Car{

name: string;
carNo:number;
regNo?:number;

}

// Creation of Object to the Person Interface

let car:Car={

    name:"Maruthi",
    carNo:15
}
let car2:Car={

    name:"Innova",
    carNo:15
}

console.log(car.name)
console.log(car2.name)
console.log(car.regNo)