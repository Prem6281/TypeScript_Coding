class Person {
    ssn: string;
    firstName: string;
    lastName: string;

    constructor(ssn: string, firstName: string, lastName: string) {
        this.ssn = ssn;
        this.firstName = firstName;
        this.lastName = lastName;
    }

    getfullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }

    getDetails(): string {
        return `${this.ssn} and ${this.getfullName()}`;
    }
}

//Object Creation- At the time of Object Creation custuctor actomatically Invocked

const person1 = new Person("12345", "John", "Doe");


console.log(person1.getDetails());
console.log(person1.getfullName());


const person2 = new Person("67890", "Kir", "Man");
console.log(person2.getDetails());

