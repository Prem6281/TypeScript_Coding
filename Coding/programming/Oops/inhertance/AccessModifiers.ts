class Employee {

    public name: string = "John";

    private salary: number = 50000;

    protected department: string = "IT";

    // Public method
    public displayDetails() {
        console.log("Name: " + this.name);
        console.log("Salary: " + this.salary);
        console.log("Department: " + this.department);
    }

    // Private method
    private showSalary() {
        console.log(this.salary);
    }
}

// Child class
class Manager extends Employee {

    public displayDepartment() {
        console.log("Department: " + this.department);

        // Cannot access private salary here
        // console.log(this.salary); // Error
    }
}

// Creating object
const emp = new Employee();

console.log(emp.name); // John

// Cannot access private and protected directly
// console.log(emp.salary);     // Error
// console.log(emp.department); // Error

emp.displayDetails();

const manager = new Manager();
manager.displayDepartment();