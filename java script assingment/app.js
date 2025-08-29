// ================= Assignment #1 =================
// Alerts are used to show messages to the user

alert("Are you searching JavaScript?"); 

var message = "Error! Please enter a valid password!";
alert(message);

alert("Welcome to Js Land...\nHappy Coding!"); 

var message = "Hello... I can run JS through my web browser's console";
alert(message); 

// Functions for greeting and info
function greetUser() {
  alert("👋 Hello! Welcome to my website.");
}

function showProjectInfo() {
  alert("📁 This is a simple HTML, CSS, and JavaScript project using alerts. No loops used!");
}

function thankUser() {
  alert("✅ Thank you for visiting!"); 
}

// Demonstrating alert placement in HTML
alert("Script in HEAD runs before page loads");
alert("Script BEFORE HTML content");

function sayHello() {
  alert("Hello from inside the HTML content!");
}

alert("Script placed AFTER HTML content");

// ================= Assignment #2 =================
// Working with variables
var username = "DaniyalRazzak";
var firstName = "Daniyal";
var lastName = "Razzak";
var fullName = firstName + " " + lastName;
alert("Your Full Name is: " + fullName);
console.log(fullName);

// Displaying a simple message
var message = "Hello World!";
alert(message);

// Displaying student information
var studentName = "Daniyal";
var age = 27;
var course = "Modern Web Development";
var city = "Karachi";
var institute = "Saylani SMIT";

alert("Student Name: " + studentName);
alert("Age: " + age);
alert("Course: " + course);
alert("City: " + city);
alert("Institute: " + institute);

// Pattern printing with newline
alert("PIZZA\nPIZZ\nPIZ\nPI\nP");

// Showing contact info and learning source
var email = "daniyalrazzak49@gmail.com";
alert("My email address is " + email);

var Book = "A smarter way to learn JavaScript.";
alert("I am trying to learn from the Book " + Book);

var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);

// ================= Assignment #3 =================
var age = 22;
alert("I am " + age + " years old");

alert("You have visited this site 14 times.");

var birthYear = 1997;
document.write("My birth year is " + birthYear + "<br>Data type of my declared variable is number <br>");

var visitorName = "samson";
var productTitle = "T-shirt(s)";
var quantity = 5;
document.write("<b>" + visitorName + "</b> ordered <b>" + quantity + " " + productTitle + "</b> on <b>XYZ Clothing store</b>");

// ================= Assignment #4 =================
document.write("<h1>Rules for naming JS variables</h1>");
document.write("Variable names can only contain <b>letters</b>, <b>numbers</b>, <b>$</b>, and <b>_</b>.<br>");
document.write("For example: <b>$my_1stVariable</b><br><br>");
document.write("Variables must begin with a <b>letter</b>, <b>$</b>, or <b>_</b>.<br>");
document.write("For example: <b>$name</b>, <b>_name</b>, or <b>name</b><br><br>");
document.write("Variable names are case <b>sensitive</b>.<br><br>");
document.write("Variable names should not be JS <b>keywords</b>.<br><br>");

// ================= Assignment #5 =================
// Arithmetic operations
var num1 = 3;
var num2 = 5;

document.write("<br> Sum of " + num1 + " and " + num2 + " is " + (num1 + num2));
document.write("<br> Subtraction of " + num1 + " and " + num2 + " is " + (num1 - num2));
document.write("<br> Multiplication of " + num1 + " and " + num2 + " is " + (num1 * num2));
document.write("<br> Division of " + num1 + " and " + num2 + " is " + (num1 / num2));
document.write("<br> Modulus of " + num1 + " and " + num2 + " is " + (num1 % num2));

// Variable increment/decrement and calculations
var num;
document.write("<br>Value after variable declaration is: " + num + "<br>");
num = 5;
document.write("Initial value: " + num + "<br>");
num++;
document.write("Value after increment is: " + num + "<br>");
num = num + 7;
document.write("Value after addition is: " + num + "<br>");
num--;
document.write("Value after decrement is: " + num + "<br>");
var remainder = num % 3;
document.write("The remainder is: " + remainder + "<br><br>");

// Cost of movie tickets
var ticketPrice = 500;
var totalCost = ticketPrice * 5;
document.write("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR<br>");

// Multiplication table using loop (better approach)
var number = 4;
document.write("<h3>Multiplication Table of " + number + "</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(number + " x " + i + " = " + (number * i) + "<br>");
}

// Celsius to Fahrenheit and vice versa
var celsius = 25;
var fahrenheitFromCelsius = (celsius * 9/5) + 32;
document.write(celsius + "°C is " + fahrenheitFromCelsius + "°F<br>");

var fahrenheit = 70;
var celsiusFromFahrenheit = (fahrenheit - 32) * 5/9;
document.write(fahrenheit + "°F is " + celsiusFromFahrenheit + "°C<br>");

// Shopping Cart example
var priceItem1 = 650;
var priceItem2 = 100;
var quantityItem1 = 3;
var quantityItem2 = 7;
var shippingCharges = 100;
var totalShoppingCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;
document.write("<h2>Shopping Cart</h2>");
document.write("Price of item 1 is " + priceItem1 + " PKR<br>");
document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + " PKR<br>");
document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + " PKR<br>");
document.write("Total cost of your order is " + totalShoppingCost + " PKR<br>");

//   Assignment #6

// ================= Increment / Decrement Example =================
var a = 10;

// Display result
document.write("<h2>Result:</h2>");
document.write("The value of a is: " + a + "<br>");
document.write("--------------------------<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>"); // Pre-increment
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>"); // Post-increment
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>"); // Pre-decrement
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>"); // Post-decrement
document.write("Now the value of a is: " + a + "<br>");

// ================= Expression Example =================
var a = 2, b = 1;

/*
Step by step:
--a = 1
--b = 0
++b = 1
b-- = 1 (but b becomes 0 after this)
So: 1 - 0 + 1 + 1 = 3
*/
var result = --a - --b + ++b + b--;

document.write("<h2>Final Result:</h2>");
document.write("a = " + a + "<br>");
document.write("b = " + b + "<br>");
document.write("result = " + result + "<br><br>");

// ================= User Greeting =================
var userName = prompt("Enter your name:");

// Greet the user
alert("Hello, " + userName + "! Welcome to our website.");

// ================= Multiplication Table =================
// Instead of writing 10 times, we use a loop
var num = 5;
document.write("<h2>Multiplication Table of " + num + "</h2>");

for (var i = 1; i <= 10; i++) {
  document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

// ================= Marks Sheet =================
// a) Take three subjects name from user
var sub1 = prompt("Enter name of first subject:");
var sub2 = prompt("Enter name of second subject:");
var sub3 = prompt("Enter name of third subject:");

// b) Total marks for each subject
var totalMarksPerSubject = 100;

// c + d) Take obtained marks from user for each subject
var marks1 = parseInt(prompt("Enter obtained marks for " + sub1 + ":"));
var marks2 = parseInt(prompt("Enter obtained marks for " + sub2 + ":"));
var marks3 = parseInt(prompt("Enter obtained marks for " + sub3 + ":"));

// e) Calculate totals
var totalObtained = marks1 + marks2 + marks3;  // ✅ your mistake: you wrote fixed numbers (54, 54, 48)
var totalMarks = totalMarksPerSubject * 3;
var percentage = (totalObtained / totalMarks) * 100;

// Display result in a table
document.write("<h2>Marks Sheet</h2>");
document.write("<table border='1' cellspacing='0' cellpadding='5'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>100</td><td>" + marks1 + "</td><td>" + ((marks1/100)*100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>100</td><td>" + marks2 + "</td><td>" + ((marks2/100)*100).toFixed(2) + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>100</td><td>" + marks3 + "</td><td>" + ((marks3/100)*100).toFixed(2) + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + percentage.toFixed(2) + "%</th></tr>");
document.write("</table>");

// ================= Assignment 7 =================
// Topic: If…else & else if statements, Testing conditions

// Q1: City check
let cityName = prompt("Enter your city name:");
if (cityName.toLowerCase() === "karachi") {
  alert("Welcome to the city of lights!");
} else {
  alert("Welcome to " + cityName);
}

// Q2: Gender check
let genderInput = prompt("Enter your gender (male/female):");
if (genderInput.toLowerCase() === "male") {
  alert("Good Morning Sir!");
} else if (genderInput.toLowerCase() === "female") {
  alert("Good Morning Ma’am!");
} else {
  alert("Good Morning!");
}

// Q3: Traffic signal colors
let signalColor = prompt("Enter traffic signal color (Red, Yellow, Green):");
if (signalColor.toLowerCase() === "red") {
  alert("Must Stop!");
} else if (signalColor.toLowerCase() === "yellow") {
  alert("Ready to move!");
} else if (signalColor.toLowerCase() === "green") {
  alert("Move now!");
} else {
  alert("Invalid color entered!");
}

// Q4: Fuel check
let fuelLeft = +prompt("Enter remaining fuel in litres:");
if (fuelLeft < 0.25) {
  alert("Please refill the fuel in your car!");
} else {
  alert("Fuel level is okay.");
}

// Q5: Conditional statements testing
// a)
var a = 4;
if (++a === 5) {
  alert("Condition for variable a is true");
}

// b)
var b = 82;
if (b++ === 83) {
  alert("Condition for variable b is true"); // will not run
}

// c)
var c = 12;
if (c++ === 13) {
  alert("Condition 1 is true");
}
if (c === 13) {
  alert("Condition 2 is true"); // will run
}
if (++c < 14) {
  alert("Condition 3 is true");
}
if (c === 14) {
  alert("Condition 4 is true"); // will run
}

// d)
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
  alert("The cost equals");
}

// e)
if (true) {
  alert("True"); // will run
}
if (false) {
  alert("False"); // never runs
}

// f)
if ("cat" < "car") {
  alert("cat is smaller than car"); // true (alphabetical order check)
}

// Q6: Marks Sheet
let sub1 = +prompt("Enter marks for Subject 1:");
let sub2 = +prompt("Enter marks for Subject 2:");
let sub3 = +prompt("Enter marks for Subject 3:");
let totalMarks = 300;
let obtainedMarks = sub1 + sub2 + sub3;
let percentage = (obtainedMarks / totalMarks) * 100;
let grade, remarks;

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

document.write("<h2>Marks Sheet</h2>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br>");

// Q7: Guess Game
let secretNum = 6;
let userGuess = +prompt("Guess the secret number (1-10):");
if (userGuess === secretNum) {
  alert("Bingo! Correct answer.");
} else if (userGuess === secretNum + 1 || userGuess === secretNum - 1) {
  alert("Close enough to the correct answer.");
} else {
  alert("Try again!");
}

// Q8: Divisible by 3
let numCheck = +prompt("Enter a number to check divisibility by 3:");
if (numCheck % 3 === 0) {
  alert("Yes, it is divisible by 3.");
} else {
  alert("Not divisible by 3.");
}

// Q9: Even or Odd
let numInput = +prompt("Enter a number:");
if (numInput % 2 === 0) {
  alert(numInput + " is Even");
} else {
  alert(numInput + " is Odd");
}

// Q10: Temperature check
let temp = +prompt("Enter the temperature:");
if (temp > 40) {
  alert("It is too hot outside.");
} else if (temp > 30) {
  alert("The Weather today is Normal.");
} else if (temp > 20) {
  alert("Today's Weather is cool.");
} else if (temp > 10) {
  alert("OMG! Today’s weather is so Cool.");
}

// Q11: Calculator
let firstNum = +prompt("Enter first number:");
let operator = prompt("Enter operator (+, -, *, /, %):");
let secondNum = +prompt("Enter second number:");
let result;

if (operator === "+") {
  result = firstNum + secondNum;
} else if (operator === "-") {
  result = firstNum - secondNum;
} else if (operator === "*") {
  result = firstNum * secondNum;
} else if (operator === "/") {
  result = firstNum / secondNum;
} else if (operator === "%") {
  result = firstNum % secondNum;
} else {
  result = "Invalid operator!";
}
alert("Result: " + result);


// ================= Assignment 8 =================
// Topic: Arrays and Loops

// Q1: Display Qualifications
let heading = document.createElement("h2");
heading.textContent = "Qualifications in Pakistan:";
document.body.appendChild(heading);

let list = document.createElement("ul");
document.body.appendChild(list);

let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil.", "PhD"];

for (let i = 0; i < qualifications.length; i++) {
  let li = document.createElement("li");
  li.textContent = `${i + 1}) ${qualifications[i]}`;
  list.appendChild(li);
}

// Q2: Student scores and percentages
let studentNames = ["sami", "shoaib", "rose"];
let scores = [320, 230, 480];
const totalMarks = 500;

for (let i = 0; i < studentNames.length; i++) {
  let percentage = (scores[i] / totalMarks) * 100;
  console.log(`Student: ${studentNames[i]}`);
  console.log(`Score: ${scores[i]} / ${totalMarks}`);
  console.log(`Percentage: ${percentage.toFixed(2)}%`);
  console.log("-------------------");
}

// Q3: Colors array modification
let colors = ["Red", "Green", "Blue", "Yellow"];
document.write("<h3>Initial Colors:</h3>" + colors.join(", ") + "<br><br>");

// a) Add color at beginning
let addAtStart = prompt("Which color to add at the beginning?");
colors.unshift(addAtStart);
document.write("a. " + colors.join(", ") + "<br><br>");

// b) Add color at end
let addAtEnd = prompt("Which color to add at the end?");
colors.push(addAtEnd);
document.write("b. " + colors.join(", ") + "<br><br>");

// c) Add two colors at beginning
colors.unshift("Orange", "Purple");
document.write("c. " + colors.join(", ") + "<br><br>");

// d) Remove first color
colors.shift();
document.write("d. " + colors.join(", ") + "<br><br>");

// e) Remove last color
colors.pop();
document.write("e. " + colors.join(", ") + "<br><br>");

// f) Insert color at specific index
let indexToAdd = +prompt("Enter index to add a color:");
let newColor = prompt("Enter color name:");
colors.splice(indexToAdd, 0, newColor);
document.write("f. " + colors.join(", ") + "<br><br>");

// g) Delete specific number of colors
let delIndex = +prompt("Enter index to delete from:");
let delCount = +prompt("Enter how many colors to delete:");
colors.splice(delIndex, delCount);
document.write("g. " + colors.join(", ") + "<br><br>");

// Q4: Sorting scores
let studentScores = [320, 230, 480, 120];
console.log("Original Scores:", studentScores);

studentScores.sort((a, b) => a - b);
console.log("Sorted Scores:", studentScores);

// Q5: Selecting cities
let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(0, 3);
console.log("All Cities:", cities);
console.log("Selected Cities:", selectedCities);

// Q6: Join array into string
let arr = ["This", "is", "my", "cat"];
let sentence = arr.join(" ");
console.log("Array:", arr);
console.log("String:", sentence);

// Q7: FIFO (Queue)
let fifoDevices = [];
fifoDevices.push("Keyboard", "Mouse", "Printer", "Monitor");

document.write("<h3>FIFO (Queue):</h3>");
while (fifoDevices.length > 0) {
  document.write("Out: " + fifoDevices.shift() + "<br>");
}

// Q8: LIFO (Stack)
let lifoDevices = [];
lifoDevices.push("Keyboard", "Mouse", "Printer", "Monitor");

document.write("<h3>LIFO (Stack):</h3>");
while (lifoDevices.length > 0) {
  document.write("Out: " + lifoDevices.pop() + "<br>");
}

// Q9: Dropdown of phone manufacturers
let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (let i = 0; i < manufacturers.length; i++) {
  document.write("<option>" + manufacturers[i] + "</option>");
}
document.write("</select><br><br>");

// Q10: Matrix printing
let matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];
for (let i = 0; i < matrix.length; i++) {
  console.log(matrix[i].join(" "));
}

// Q11: Counting 1–10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Q12: Multiplication Table
let tableNum = +prompt("Enter table number:");
let tableLen = +prompt("Enter table length:");
document.write(`<h3>Table of ${tableNum}</h3>`);
for (let i = 1; i <= tableLen; i++) {
  document.write(`${tableNum} x ${i} = ${tableNum * i}<br>`);
}

// Q13: Fruit names
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let fruit of fruits) {
  console.log(fruit);
}

// Q14: Series (counting, reverse, even, odd, 2k)
document.write("<b>Counting:</b><br>");
for (let i = 1; i <= 15; i++) {
  document.write(i + (i < 15 ? ", " : "<br><br>"));
}

document.write("<b>Reverse Counting:</b><br>");
for (let i = 10; i >= 1; i--) {
  document.write(i + (i > 1 ? ", " : "<br><br>"));
}

document.write("<b>Even:</b><br>");
for (let i = 0; i <= 20; i += 2) {
  document.write(i + (i < 20 ? ", " : "<br><br>"));
}

document.write("<b>Odd:</b><br>");
for (let i = 1; i < 20; i += 2) {
  document.write(i + (i < 19 ? ", " : "<br><br>"));
}

document.write("<b>Series:</b><br>");
for (let i = 2; i <= 20; i += 2) {
  document.write(i + "k" + (i < 20 ? ", " : ""));
}

// Q15: Bakery search
let items = ["cake", "apple pie", "cookie", "chips", "patties"];
let userItem = prompt("Welcome to ABC Bakery. What do you want?").toLowerCase();

if (items.includes(userItem)) {
  document.write(userItem + " is <b>available</b> in our bakery.");
} else {
  document.write("We are sorry, " + userItem + " is <b>not available</b>.");
}

// Q16: Largest number
let numbers = [24, 53, 78, 91, 12];
let largest = Math.max(...numbers);
document.write("<br>Array: " + numbers.join(", "));
document.write("<br>Largest Number: " + largest);

// Q17: Smallest number
let smallest = Math.min(...numbers);
document.write("<br>Smallest Number: " + smallest);

// Q18: Multiples of 5 (1–100)
document.write("<br><b>Multiples of 5 (1–100):</b><br>");
for (let i = 5; i <= 100; i += 5) {
  document.write(i + (i < 100 ? ", " : ""));
}