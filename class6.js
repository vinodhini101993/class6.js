//Task:1
//Employee salary problem
function getYearlySalary() {
    return 45000 * 12;
}

console.log(getYearlySalary());

//Task:2
// Student Pass or Fail
function checkResult(marks) {
    if (marks >= 35) {
        return "Pass";
    } else {
        return "Fail";
    }
}

let marks = 72;
console.log(checkResult(marks));

//Task:3
//Food Bill
function calculateBill(price, quantity) {
    return price * quantity;
}

let burgerPrice = 180;
let quantity = 3;

let total = calculateBill(burgerPrice, quantity);

console.log("Total Bill = Rs." + total);

//Task:4
//Welcome Employee
function greetEmployee(name, department) {
    console.log("Welcome :" + name);
    console.log("Department : " + department);
}

greetEmployee("vinodhini", "Development");

//Task:5
// Shopping Discount
function getFinalAmount(price, discount) {
  return price - discount;
}

const price = 5000;
const discount = 500;

console.log(getFinalAmount(price, discount)); // 4500

//Task:6
//Company Login
function login(callback) {
  console.log("Login Successful");
  callback();
}

function loadDashboard() {
  console.log("Loading Dashboard...");
}

login(loadDashboard);

//Task:7
//Food Delivery
function processStep(step) {
  console.log(step);
}

function orderStatus(callback) {
  callback("Order Received");
  callback("Preparing Food");
  callback("Out for Delivery");
  callback("Delivered");
}

orderStatus(processStep);

//Task:8
//Lucky Draw
function* couponGenerator() {
  yield "10%";
  yield "20%";
  yield "50%";
  yield "Better Luck Next Time";
}

const coupons = couponGenerator();

console.log(coupons.next().value); // 10%
console.log(coupons.next().value); // 20%
console.log(coupons.next().value); // 50%
console.log(coupons.next().value); // Better Luck Next Time

//Task:9
// Employee Bonus

function bonus(salary) {
  return function(extraBonus) {
    console.log(`Total Salary : ${salary + extraBonus}`);
  };
}

bonus(50000)(5000);

//Task:10
// Merge Employee Details

const employeePersonal = {
  name: "Vinodhini",
  age: 25
};

const employeeOffice = {
  employeeId: 101,
  department: "HR"
};

const employee = {
  ...employeePersonal,
  ...employeeOffice
};
console.log(employee);

//Task:11
//Shopping Cart
const cart1 = ["Shirt", "Shoes"];
const cart2 = ["Watch", "Bag"];

const mergedCart = [...cart1, ...cart2];

console.log(mergedCart);

//Task:12
// Student Marks

function student(name, ...marks) {
    let total = marks.reduce((sum, mark) => sum + mark, 0);
    let average = total / marks.length;

    console.log("Student :", name);
    console.log("Total Marks :", total);
    console.log("Average :", average);
}

student("vinodhini", 90, 85, 88, 95);

//Task:13
// Product Details 
const product = {
    name: "Laptop",
    price: 65000,
    brand: "Dell",
    stock: 20
};

const { name, Price } = product;

console.log("Name :", name);
console.log("Price :", price);

//Task:14
//Customer Details
const emp = [101, "vinodhini", "Chennai", 9876543210];

const [id, Name, city] = emp;

console.log("ID :", id);
console.log("Name :", name);
console.log("City :", city);

//Task:15
// Add Product
let cart = ["Mobile", "Laptop"];

cart.push("Headphone");

console.log(cart);

//Task:16
//Remove Last Product
let Cart = ["Mobile", "Laptop", "Headphone"];

cart.pop();

console.log(cart);

//Task:17
//Replace Employee
let students = ["Rahul", "Arun", "John", "David"];

// Replace "John" with "Naveen"
students.splice(2, 1, "Naveen");

console.log(students);
//Task:18
//Search Product
let products = ["Mouse", "Keyboard", "Monitor", "Laptop"];

console.log(products.includes("Laptop"));

//Task:19
// Employee Ranking
let salaries = [25000, 45000, 30000, 70000];
salaries.sort((a, b) => a - b);
console.log(salaries);

//Task:20
//Reverse Chat Messages
let messages = ["Hi", "Hello", "How are you?", "Good Morning"];
messages.reverse();
console.log(messages);

// Employee Management System
    const employees = [];

// 1. Add Employee
function addEmployee(id, name, salary) {
    employees.push({ id, name, salary });
    console.log("Employee added successfully.");
}

// 2. View Employees
function viewEmployees() {
    if (employees.length === 0) {
        console.log("No employees found.");
        return;
    }
    console.table(employees);
}

// 3. Search Employee by ID
function searchEmployeeById(id) {
    const employee = employees.find(emp => emp.id === id);

    if (employee) {
        console.log("Employee Found:", employee);
    } else {
        console.log("Employee not found.");
    }
}

// 4. Calculate Salary + Bonus
function calculateSalaryBonus(id) {
    const employee = employees.find(emp => emp.id === id);

    if (employee) {
        const bonus = employee.salary * 0.10; // 10% bonus
        const totalSalary = employee.salary + bonus;

        console.log(`Employee: ${employee.name}`);
        console.log(`Salary: ${employee.salary}`);
        console.log(`Bonus: ${bonus}`);
        console.log(`Total Salary: ${totalSalary}`);
    } else {
        console.log("Employee not found.");
    }
}

// 5. Remove Employee
function removeEmployee(id) {
    const index = employees.findIndex(emp => emp.id === id);

    if (index !== -1) {
        employees.splice(index, 1);
        console.log("Employee removed successfully.");
    } else {
        console.log("Employee not found.");
    }
}

// 6. Sort Employees by Salary
function sortEmployeesBySalary() {
    const sortedEmployees = [...employees].sort(
        (a, b) => a.salary - b.salary
    );

    console.log("Employees Sorted by Salary:");
    console.table(sortedEmployees);
}

// 7. Find Employee by Name
function findEmployeeByName(name) {
    const result = employees.filter(
        emp => emp.name.toLowerCase() === name.toLowerCase()
    );

    if (result.length > 0) {
        console.table(result);
    } else {
        console.log("Employee not found.");
    }
}

// 8. Display Employee Details using Destructuring
function displayEmployeeDetails() {
    employees.forEach(employee => {
        const { id, name, salary } = employee;

        console.log(
            `ID: ${id}, Name: ${name}, Salary: ${salary}`
        );
    });
}


// example;

addEmployee(101, "John", 50000);
addEmployee(102, "Alice", 60000);
addEmployee(103, "David", 45000);

viewEmployees();

searchEmployeeById(102);

calculateSalaryBonus(101);

findEmployeeByName("Alice");

sortEmployeesBySalary();

displayEmployeeDetails();

removeEmployee(103);

viewEmployees();