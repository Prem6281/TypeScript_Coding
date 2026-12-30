//Alias- One Declaration and reuse to multiple Objects
//type product is not the object

type product={
name: string,
price:number,
getInfo:()=>string
}

let book1:product ={
name: "Java Book",
price:300,
getInfo:function(){

    return `${this.name} and cost is ${this.price}`
}
}

let book2:product ={
name: "Python Book",
price:500,
getInfo:function(){

    return `${this.name} and cost is ${this.price}`
}
}

console.log(book1.getInfo())
console.log(book2.getInfo())