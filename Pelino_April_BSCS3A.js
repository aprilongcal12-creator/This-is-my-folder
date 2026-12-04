// School information and passing grade
let schoolName = "CCNHS";
let schoolYear = 2026;
let passingGrade = 75;

// Arrays containing students, subjects, and grades
let students = ["April", "Kringo", "Vanna"];
let subjects = ["Math", "Science", "English"];
let grades = [85, 75, 90];

// Parent class for Person
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Returns the person's introduction
    introduce() {
        return `Hello, my name is ${this.name}.`;
    }

    // Returns the person's age
    getAge() {
        return this.age;
    }
}

// Student class inherits properties from Person
class Student extends Person {
    constructor(name, age, studentId, grade) {
        super(name, age);
        this.studentId = studentId;

        // Private grade variable using closure
        let _grade = grade;

        // Gets the student's grade
        this.getGrade = function () {
            return _grade;
        };

        // Updates the grade if it is valid
        this.setGrade = function (newGrade) {
            if (newGrade >= 0 && newGrade <= 100) {
                _grade = newGrade;
            }
        };
    }

    // Displays the student's study activity
    study() {
        return `${this.name} is studying.`;
    }

    // Checks if the student passed or failed
    checkResult() {
        if (this.getGrade() >= passingGrade) {
            return `${this.name} passed!`;
        } else {
            return `${this.name} failed.`;
        }
    }
}

// Teacher class inherits from Person
class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }

    // Displays the subject being taught
    teach() {
        return `${this.name} is teaching ${this.subject}.`;
    }
}

// School class manages enrolled students
class School {
    constructor(name, location) {
        this.name = name;
        this.location = location;
        this.students = [];
    }

    // Adds a student to the school
    addStudent(student) {
        this.students.push(student);
    }

    // Displays all enrolled students
    showStudents() {
        this.students.forEach(student => {
            console.log(student.name);
        });
    }
}

// Creating student objects
let student1 = new Student("April", 20, "S001", 85);
let student2 = new Student("Vanna", 21, "S002", 72);

// Creating a teacher object
let teacher1 = new Teacher("Mr. Yu", 35, "CSElec1");

// Creating a school object
let school1 = new School("Calbayog City National High School", "Calbayog City");

// Object containing school address
let address = {
    city: "Calbayog City",
    province: "Samar",
    country: "Philippines"
};

// Object containing additional school information
let schoolInfo = {
    principal: "Mr. Ortiz",
    totalStudents: 500,
    established: 1995
};

// BankAccount class demonstrating encapsulation
class BankAccount {
    #balance;

    constructor(owner, balance) {
        this.owner = owner;
        this.#balance = balance;
    }

    // Adds money to the account
    deposit(amount) {
        this.#balance += amount;
    }

    // Returns the current balance
    getBalance() {
        return this.#balance;
    }
}

// Creating a bank account object
let account1 = new BankAccount("Vanna", 1000);

// Parent class for animals
class Animal {
    makeSound() {
        throw new Error("makeSound() must be implemented.");
    }
}

// Dog class overrides the makeSound method
class Dog extends Animal {
    makeSound() {
        return "Dog says: Woof!";
    }
}

// Cat class overrides the makeSound method
class Cat extends Animal {
    makeSound() {
        return "Cat says: Meow!";
    }
}

// Creating animal objects
let dog = new Dog();
let cat = new Cat();

// Displaying animal sounds
console.log(dog.makeSound());
console.log(cat.makeSound());

// Checking the current school year
if (schoolYear >= 2026) {
    console.log("Current school year.");
}

// Checking if the first grade meets the passing grade
if (grades[0] >= passingGrade) {
    console.log("Vanna passed Math.");
} else {
    console.log("Vanna failed Math.");
}

// Checking if there are at least three students
if (students.length >= 3) {
    console.log("There are at least 3 students.");
}

// For loop to display all students
for (let i = 0; i < students.length; i++) {
    console.log("Student:", students[i]);
}

// For...of loop to display all subjects
for (let subject of subjects) {
    console.log("Subject:", subject);
}

// While loop to display all grades
let i = 0;

while (i < grades.length) {
    console.log("Grade:", grades[i]);
    i++;
}

// Displaying student information
console.log(student1.introduce());
console.log(student1.study());
console.log(student1.checkResult());

// Displaying second student information
console.log(student2.introduce());
console.log(student2.checkResult());

// Displaying teacher information
console.log(teacher1.introduce());
console.log(teacher1.teach());

// Adding students to the school
school1.addStudent(student1);
school1.addStudent(student2);

// Displaying enrolled students
console.log("Students enrolled:");
school1.showStudents();

// Depositing money into the bank account
account1.deposit(500);
console.log("Bank balance:", account1.getBalance());

// Displaying address and school information
console.log("Address:", address.city, address.province);
console.log("Principal:", schoolInfo.principal);