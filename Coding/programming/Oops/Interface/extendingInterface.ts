// Parent Interface
interface Person {
    name: string;
    age: number;
    display(): void;
}

// Child Interface
interface Student extends Person {
    course: string;
}

// Creating object
let s1: Student = {
    name: "John",
    age: 22,
    course: "TypeScript",

    display() {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Course: " + this.course);
    }
};

s1.display();