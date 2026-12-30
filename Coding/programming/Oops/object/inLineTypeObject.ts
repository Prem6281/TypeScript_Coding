//Inline Type Object- We can define datatype to the Object
//Need to declare for every Object

let student:{

name:string,
class:number,
grade:string,
getdetails:()=>string

}=

{
name:"prem chand",
class:4,
grade:"A",
getdetails:function(){

    return `${this.name} and he is class ${this.class} and grade is ${this.grade}`
}
}

console.log(student.getdetails());

