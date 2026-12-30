interface Book{
title:string;
readonly author:string;
price:number;
display():void; //Abstract Method
}

let b1:Book={
title:"Python",
author:"Prem",
price:21,
display(){
    console.log("Learn Python")
}

}


console.log(b1.title)
console.log(b1.author)
console.log(b1.price)
b1.display()

console.log(b1.title="Java")
// console.log(b1.author="Java") read-only Property

