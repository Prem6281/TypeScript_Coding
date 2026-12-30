
class Student {

    readonly studentName: string;
    studentID: number;
    email?: string;

    static schoolName: string = "Govt High School";

    constructor(sname: string, sid: number, email?: string) {
        this.studentName = sname;
        this.studentID = sid;
        this.email = email;
    }

    displayDetails(): void {
        console.log("Student Name:", this.studentName);
        console.log("Student ID:", this.studentID);

        if (this.email) {
            console.log("Email:", this.email);
        }
        else {
            console.log("Email not found");
        }

        console.log("School Name:", Student.schoolName);
    }

    static changeSchoolName(newName: string) {
        Student.schoolName = newName;
    }
}

let obj1 = new Student("Prem", 101);
let obj2 = new Student("Chand", 102, "Prem@gmail.com");

obj1.displayDetails();
obj2.displayDetails();

// Changing static property
Student.changeSchoolName("Kms School");

// Displaying updated school name
obj1.displayDetails();
obj2.displayDetails();
