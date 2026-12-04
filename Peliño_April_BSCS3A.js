// Student information using variables
let studentName = "April";
let age = 21;
let course = "BSCS";
let yearLevel = 3;
let section = "A";
let school = "NWSSU";
let status = "Regular";
let tuition = 15000;
let subjects = 6;
let isEnrolled = true;

// Constant student and school information
const studentID = "2024-153-1";
const semester = "First Semester";
const department = "College of Computing";
const adviser = "Prof. Yu";
const passingGrade = 75;
const schoolYear = "2026-2027";
const campus = "Main Campus";
const currency = "PHP";
const maxUnits = 21;
const systemName = "NWSSU Student System";

// Arrow functions for different operations
const greet = (name) => `Hello, ${name}!`;
const calculateBalance = (fee, payment) => fee - payment;
const add = (a, b) => a + b;
const multiply = (a, b) => a * b;
const checkGrade = (grade) => grade >= passingGrade;

// Display the student's information
console.log(`Student Name: ${studentName}`);
console.log(`Student ID: ${studentID}`);
console.log(`Age: ${age}`);
console.log(`Course: ${course}`);
console.log(`Year Level: ${yearLevel}`);
console.log(`Section: ${section}`);
console.log(`School: ${school}`);
console.log(`Status: ${status}`);
console.log(`Tuition Fee: ${currency} ${tuition}`);
console.log(`Number of Subjects: ${subjects}`);
console.log(`Semester: ${semester}`);
console.log(`School Year: ${schoolYear}`);

// Creating an array of grades
const grades = [90, 85, 88, 92];

// Array destructuring to get the first two grades
const [grade1, grade2] = grades;

// Creating an array of student names
const names = ["April", "Vanna", "Yuko"];

// Getting the first and second names using destructuring
const [firstName, secondName] = names;

// Creating an array of scores
const scores = [95, 89, 91];

// Getting the first two scores
const [score1, score2] = scores;

// Creating a student object
const student = {
    name: "April",
    age: 20,
    course: "BSCS"
};

// Object destructuring to get student information
const { name, age: studentAge } = student;

// Creating an enrollment object
const enrollment = {
    id: "2026-001",
    semester: "First Semester",
    status: "Enrolled"
};

// Getting enrollment information using destructuring
const { id, semester: currentSemester } = enrollment;

// Creating a school information object
const schoolInfo = {
    schoolName: "NWSSU",
    campusName: "Main Campus",
    location: "Samar"
};

// Getting school information using destructuring
const { schoolName, campusName } = schoolInfo;

// Creating two arrays of subjects
const firstSubjects = ["Programming", "Database"];
const secondSubjects = ["Networking", "Web Development"];

// Using spread operator to combine two arrays
const allSubjects = [...firstSubjects, ...secondSubjects];
const newGrades = [...grades, 95, 87];

// Creating an object with basic student information
const basicInfo = {
    name: "April",
    course: "BSCS"
};

// Using spread operator to add more student information
const completeInfo = {
    ...basicInfo,
    yearLevel: 3,
    section: "A"
};

// Creating an object for contact information
const contactInfo = {
    email: "aprilongcal12@gmail.com",
    phone: "09927339224"
};

// Combining basic and contact information
const studentProfile = {
    ...basicInfo,
    ...contactInfo
};

// Using map() to double every grade
const doubledGrades = grades.map((grade) => grade * 2);

// Using map() to convert subjects into uppercase
const upperSubjects = allSubjects.map((subject) => subject.toUpperCase());

// Using filter() to get grades that are 85 and above
const passingGrades = grades.filter((grade) => grade >= 85);

// Filtering subjects with names longer than 10 characters
const longSubjects = allSubjects.filter((subject) => subject.length > 10);

// Creating an address object
const address = {
    city: "Calbayog",
    province: "Samar"
};

// Using optional chaining to access object properties
const cityName = address?.city;
const zipCode = address?.zipCode;

// Creating a guardian object with contact information
const guardian = {
    name: "Vanna",
    contact: {
        phone: "09918912532"
    }
};

// Accessing guardian information using optional chaining
const guardianName = guardian?.name;
const guardianEmail = guardian?.contact?.email;

// Displaying the results of arrow functions
console.log(greet(studentName));
console.log(`Balance: ${calculateBalance(tuition, 5000)}`);
console.log(`Sum: ${add(10, 20)}`);
console.log(`Product: ${multiply(5, 4)}`);
console.log(`Passing Grade: ${checkGrade(90)}`);

// Displaying the first two grades
console.log(`First Grade: ${grade1}`);
console.log(`Second Grade: ${grade2}`);

// Displaying the first two student names
console.log(`First Name: ${firstName}`);
console.log(`Second Name: ${secondName}`);

// Displaying the first two scores
console.log(`Score 1: ${score1}`);
console.log(`Score 2: ${score2}`);

// Displaying destructured student and school information
console.log(`Student: ${name}`);
console.log(`Student Age: ${studentAge}`);
console.log(`Enrollment ID: ${id}`);
console.log(`Current Semester: ${currentSemester}`);
console.log(`School: ${schoolName}`);
console.log(`Campus: ${campusName}`);

// Displaying combined subjects and grades
console.log(`All Subjects: ${allSubjects}`);
console.log(`New Grades: ${newGrades}`);

// Displaying combined student objects
console.log(`Complete Info: ${JSON.stringify(completeInfo)}`);
console.log(`Student Profile: ${JSON.stringify(studentProfile)}`);

// Displaying results from map() methods
console.log(`Doubled Grades: ${doubledGrades}`);
console.log(`Uppercase Subjects: ${upperSubjects}`);

// Displaying results from filter() methods
console.log(`Passing Grades: ${passingGrades}`);
console.log(`Long Subjects: ${longSubjects}`);

// Displaying address information
console.log(`City: ${cityName}`);
console.log(`Zip Code: ${zipCode ?? "Not available"}`);

// Displaying guardian information
console.log(`Guardian: ${guardianName}`);
console.log(`Guardian Email: ${guardianEmail ?? "Not available"}`);