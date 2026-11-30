// Lesson 1: Data and variables
const name = "Ashraf";
const university = "Universitas Indonesia";
const major = "Computer Science";
let isSleeping = true;

// Print
console.log("Hi, i am", name);
console.log("I'm a", major, "undergraduate at", university);
console.log("So far, my sleeping status is:", isSleeping);

// Lesson 2: If-Else condition
if (isSleeping) {
    console.log(name, "Is sleeping...");
} else {
    console.log(name, "is not even sleeping!")
}

// Lesson 3: Functions
function checkSleepStatus(personName, sleeping) {
    if (sleeping) {
        console.log(personName, "Is sleeping...")
    } else {
        console.log(personName, "is not even sleeping!")
    }
}

checkSleepStatus(name, true)

// Lesson 4: Array and Loops
const frontend = ["HTML", "CSS", "Javasript"]
const backend = ["Django"]

frontend.push("React.js"); 
backend.push("Node.js");

for (const item of frontend) {
    for (const bruh of backend) {
        console.log("Learning:", item)
        console.log("and also", bruh)
    }
}

// Lesson 5: Objects
const projects = [
    {title: "Frontend", tech: "HTML, CSS, & Javascript", completed: true},
    {title: "Backend", tech: "Django & Node.js", completed: false}
];

for (const item of projects) {
    console.log("Title:", item.title);
    console.log("Tech:", item.tech);
    if (item.completed) {
        console.log("Yeah, it's done lil bro.");
    } else {
        console.log("Errr... i don't think so...");
    }
}

// The Test: Learning Progress Tracker
const courses = [
    {name: "HTML & CSS", progress: 100, isRequired: true},
    {name: "Javascript", progress: 70, isRequired: true},
    {name: "React & Node.Js", progress: 0, isRequired: false}
];

function printSummary(courseList) {
    for (const course of courseList) {
        if (course.progress === 100) {
            console.log(`${course.name}: Completed!`);
        } else if (course.progress > 0) {
            console.log(`${course.name}: In progress ${course.progress}%`);
        } else {
            console.log(`${course.name}: Not started!`)
        }
    }
}

function countCompleted(courseList) {
    let count = 0

    for (const course of courseList) {
        if (course.progress === 100) {
            count += 1
        }
    }

    return count
}

printSummary(courses)
const totalDone = countCompleted(courses)
console.log("Total completed:", totalDone)