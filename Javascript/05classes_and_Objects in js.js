class Student {

    // Data Members / Properties
    name;
    age;
    course;

    // Function / Method
    introduce() {
        console.log("My name is " + this.name);    // this:  jis object ke through method call hua hai, us object ko refer karna.
        console.log("My age is " + this.age);
        console.log("My course is " + this.course);
    }
}

// Object create karna
let student1 = new Student();

// Data members mein values store karna
student1.name = "Rahul";
student1.age = 20;
student1.course = "CSE";

// Function call karna
student1.introduce();

// We use constructor to assign values to objects 
class Student {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }
    introduce() {
        console.log("My name is " + this.name);
        console.log("My age is " + this.age);
        console.log("My course is " + this.course);
    }
}

let student1 = new Student("Rahul", 20, "CSE");
let student2 = new Student("Aman", 21, "ECE");

student1.introduce();
student2.introduce();

// Methods with parameters 
class Student {
    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }
    introduce() {
        console.log("My name is " + this.name);
    }
    study(subject) {
        console.log(this.name + " is studying " + subject);
    }
}
let student1 = new Student("Rahul", 20, "CSE");
student1.introduce();
student1.study("JavaScript");


// Methods can be used to return values 
class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getAge() {
        return this.age;
    }
}
let student1 = new Student("Rahul", 20);
let age = student1.getAge();
console.log(age);


//------  Encapsulation -----// Keeping data members private using #name
class Student {
    #marks;   // private data can only be accessed by getter method // console.log(student1.#marks); will give error
    constructor(name, marks) {
        this.name = name;
        this.#marks = marks;
    }
    getMarks() {
        return this.#marks;    // getter methods 
    }
}
let student1 = new Student("Rahul", 90);
console.log(student1.name);
console.log(student1.getMarks());


// ---------------- Getter and Setter ----------------
// Private data ke saath getter/setter ka concept aata hai.
class Student {

    #marks;

    constructor(name, marks) {
        this.name = name;
        this.#marks = marks;
    }
    get marks() {
        return this.#marks;
    }
    set marks(value) {
        if (value >= 0 && value <= 100) {
            this.#marks = value;
        }
    }
}
let student1 = new Student("Rahul", 90);
console.log(student1.marks);
student1.marks = 95;
console.log(student1.marks);


// ----------- Static members  ------
// Ab ek aur important concept: static.  Normally property object ki hoti hai:
class Student {
    static college = "MMMUT";
    constructor(name) {
        this.name = name;
    }
}
console.log(Student.college);

// Static Methods 
class Student {
    static collegeInfo() {
        console.log("MMMUT is a university");
    }
}
Student.collegeInfo();

// ----- Inheritence ---------
class Person {

    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log("My name is " + this.name);
    }
}

class Student extends Person {

    constructor(name, age, course) {
        super(name, age);
        this.course = course;
    }

    study() {
        console.log(this.name + " is studying " + this.course);
    }
}

let student1 = new Student("Rahul", 20, "CSE");

student1.introduce();
student1.study();

/// ----------- Method Overriding----------------
// Child class parent ke method ko apne according redefine kar sakti hai.
class Person {

    introduce() {
        console.log("I am a person");
    }
}

class Student extends Person {

    introduce() {
        console.log("I am a student");
    }
}

let s1 = new Student();

s1.introduce();

//------- Polymorphism ----------
// method overriding se polymorphism ka concept aata hai 
class Person {

    introduce() {
        console.log("I am a person");
    }
}

class Student extends Person {

    introduce() {
        console.log("I am a student");
    }
}

class Teacher extends Person {

    introduce() {
        console.log("I am a teacher");
    }
}

let people = [
    new Student(),
    new Teacher()
];

for (let person of people) {
    person.introduce();
}