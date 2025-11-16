// Number Check
const number1 = parseFloat(prompt("Ek number dalo:"));
if (isNaN(number1)) console.log("Invalid input!");
else if (number1 > 0) console.log("Positive number");
else if (number1 < 0) console.log("Negative number");
else console.log("Zero");


// Age Category
const age1 = parseInt(prompt("Age dalo:"), 10);
if (isNaN(age1) || age1 < 0) console.log("Valid age dalo!");
else if (age1 <= 12) console.log("Child");
else if (age1 <= 19) console.log("Teenager");
else if (age1 <= 59) console.log("Adult");
else console.log("Senior Citizen");


// Temperature Message
const temp = parseFloat(prompt("Temperature dalo:"));
if (isNaN(temp)) console.log("Valid temperature dalo!");
else if (temp < 0) console.log("Freezing cold!");
else if (temp <= 15) console.log("Cold weather");
else if (temp <= 30) console.log("Pleasant day");
else console.log("Hot day");


// Marks Grade System
const marks1 = parseFloat(prompt("Marks dalo:"));
if (isNaN(marks1) || marks1 < 0 || marks1 > 100) console.log("0-100 ke beech dalo!");
else if (marks1 >= 90) console.log("A");
else if (marks1 >= 80) console.log("B");
else if (marks1 >= 70) console.log("C");
else if (marks1 >= 60) console.log("D");
else console.log("Fail");


// Traffic Light System
const light = prompt("Color (red/yellow/green):");
if (!light) console.log("Color dalo!");
else {
    const c = light.trim().toLowerCase();
    if (c === "red") console.log("Stop");
    else if (c === "yellow") console.log("Get Ready");
    else if (c === "green") console.log("Go");
    else console.log("Invalid");
}


// Password Strength Check
const pass1 = prompt("Password dalo:");
if (!pass1) console.log("Password empty nahi!");
else if (pass1.length < 6) console.log("Weak");
else if (pass1.length <= 10) console.log("Moderate");
else console.log("Strong");


// Electricity Bill
const units1 = parseInt(prompt("Units dalo:"), 10);
if (isNaN(units1) || units1 < 0) console.log("Valid units!");
else if (units1 <= 100) console.log("₹5/unit");
else if (units1 <= 200) console.log("₹7/unit");
else if (units1 <= 500) console.log("₹10/unit");
else console.log("₹12/unit");


// BMI Category
const bmi1 = parseFloat(prompt("BMI dalo:"));
if (isNaN(bmi1) || bmi1 <= 0) console.log("Valid BMI!");
else if (bmi1 < 18.5) console.log("Underweight");
else if (bmi1 < 25) console.log("Normal");
else if (bmi1 < 30) console.log("Overweight");
else console.log("Obese");


// Exam Eligibility
const att1 = parseFloat(prompt("Attendance % dalo:"));
if (isNaN(att1) || att1 < 0 || att1 > 100) console.log("0-100 ke beech!");
else if (att1 >= 75) console.log("Eligible ✅");
else if (att1 >= 60) console.log("Warning ⚠️");
else console.log("Not Eligible ❌");


// Number Parity
const number2 = parseFloat(prompt("Number dalo:"));
if (isNaN(number2)) console.log("Valid number!");
else if (number2 === 0) console.log("Zero");
else if (number2 % 2 === 0) console.log("Even");
else console.log("Odd");


// Leap Year Check
const year1 = parseInt(prompt("Year dalo:"), 10);
if (isNaN(year1) || year1 <= 0) console.log("Valid year!");
else if (year1 % 400 === 0) console.log("Leap year");
else if (year1 % 4 === 0 && year1 % 100 !== 0) console.log("Leap year");
else console.log("Not a leap year");


// Login Authentication
const user = prompt("Username:");
const pass2 = prompt("Password:");
if (!user || !pass2) console.log("Enter both!");
else if (user === "admin" && pass2 === "1234") console.log("Login successful");
else console.log("Invalid");


// Grades Based on Marks
const marks2 = parseFloat(prompt("Marks:"));
if (isNaN(marks2) || marks2 < 0 || marks2 > 100) console.log("0-100!");
else if (marks2 >= 90) console.log("A");
else if (marks2 >= 75) console.log("B");
else if (marks2 >= 50) console.log("C");
else console.log("Fail");


// Time Greeting
const hour1 = parseInt(prompt("Hour (0-23):"), 10);
if (isNaN(hour1) || hour1 < 0 || hour1 > 23) console.log("Valid hour!");
else if (hour1 < 12) console.log("Good Morning");
else if (hour1 < 18) console.log("Good Afternoon");
else console.log("Good Evening");


// Discount Eligibility
const amt1 = parseFloat(prompt("Purchase amount:"));
if (isNaN(amt1) || amt1 < 0) console.log("Valid amount!");
else if (amt1 >= 5000) console.log("20% discount");
else if (amt1 >= 2000) console.log("10% discount");
else console.log("No discount");


// Driving Age and License Check
let age = parseInt(prompt("Enter your age:"));
let license = prompt("Do you have a license? (Yes/No)");

if (isNaN(age) || age < 0) {
    console.log("Valid age dalo!");
} else if (license === null) {
    console.log("License status dalo!");
} else {
    const lic = license.trim().toLowerCase();
    if (age >= 18 && lic === "yes") console.log("Eligible to drive");
    else if (age < 18 && lic === "yes") console.log("Not eligible to drive by age");
    else console.log("You need a license to drive");
}


// Loan Eligibility
let salary = parseInt(prompt("Enter your salary:"));
let credit = parseInt(prompt("Enter your credit score:"));

if (isNaN(salary) || isNaN(credit)) console.log("Valid salary/score!");
else if (salary >= 50000 && credit >= 700) console.log("Loan Approved");
else if (salary >= 50000 || credit >= 700) console.log("Loan Pending");
else console.log("Loan Denied");


// Working Hours & Overtime Pay
let hours = parseInt(prompt("Enter working hours:"));
let rate = parseInt(prompt("Enter hourly rate:"));

if (isNaN(hours) || isNaN(rate)) console.log("Valid input!");
else if (hours > 40 && rate > 200) console.log("Overtime pay applicable");
else if (hours > 40 && rate <= 200) console.log("No overtime pay");
else console.log("No overtime");


// School Grade Check
let marks = parseInt(prompt("Enter marks:"));
let attendance = parseInt(prompt("Enter attendance percentage:"));

if (isNaN(marks) || isNaN(attendance)) {
    console.log("Valid marks/attendance!");
} else if (marks >= 75 && attendance >= 80) {
    console.log("Good student");
} else if (marks >= 75 && attendance < 80) {
    console.log("Needs to improve attendance");
} else if (marks < 75 && attendance >= 80) {
    console.log("Needs to improve marks");
} else {
    console.log("Needs improvement in both");
}
