//Parent Class variale Can hold the child class Object  

class Parent {

    constructor(){
        console.log("This is Parent Calss Constructor")
    }
    display() {
        console.log("Parent Class");
    }
}

class Child extends Parent {
     constructor(){
        super();
        console.log("This is Child Calss Constructor")
    }
    display() {
        super.display();
        console.log("Child Class");
    }
}

let par = new Child();
par.display();

