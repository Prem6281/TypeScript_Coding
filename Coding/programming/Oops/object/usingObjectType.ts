//Using Object Type- Directly define values to the variables

let employee={
    name:"premchand",
    age:27,
    job:"QA Engineer",
    getDetails:function():string{
        return `Name is ${this.name} and Age is ${this.age} and job is ${this.job}`
    }
}

console.log("type of the employee: " +typeof employee);


//approach1: Access the data using the dot notation (.)

console.log(employee.name,employee.job,employee.age);
console.log(employee.getDetails());


//approach2: Access the data using the bracket notation ([])
console.log(employee["name"],employee["job"],employee["age"]);
console.log(employee["getDetails"]());


//Modify the Value
employee.name="Suryanarayana"
console.log("After Modification of Name: " +employee.name)