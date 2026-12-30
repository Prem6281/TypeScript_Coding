// Interface
interface Person {
    name: string;
    age: number;
    display(): void;
}

// Class implements Interface
class Student implements Person {

    name: string;
    age: number;

    // Constructor
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    display() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
}

// Creating object
let s2 = new Student("John", 22);

s2.display();