// question 1
let students = [
    { name: "Ali", marks: 80 },
    { name: "Sara", marks: 45 },
    { name: "Sakina", marks: 60 },
    { name: "Ayesha", marks: 30 }
];

for (let i = 0; i < students.length; i++ ){

let student = students[i];

if (student.marks >= 50 ){
    console.log(student.name + " is Pass");
}
else {
    console.log(student.name + " is Fail");
}
}

//question 2
let cart = [100, 250, 75, 25];
let total = 0 ;

for (let i = 0; i < cart.length; i++ ){

    total += cart[i];
}
console.log("total bill:" + total);
  
//question 3
let correctEmail = prompt("create your email");
let correctpassword = prompt("create your password");

let Email = prompt("enter your email");
let password = prompt("enter your password");

if (Email === correctEmail && password === correctpassword){
    console.log("Login Successfull!");
}
else{
    console.log("Invaild Email or Paassword");
}
//question 4
let products = [
    {name: "laptop", stock: 5},
    {name: "mobiles", stock: 3},
    {name: "computer", stock: 10},
];
for (let i = 0; i < products.length; i++ ){

    if (products[i].stock > 0){
console.log(products[i].name + " is in stock");
     }
     else {
        console.log(products[i].name + "  out of stock");
}
}
//question 5
let users = ["sara","zara","ali","adeeb"];
let SearchUser = "sara";
let found = false;
for (let i = 0; i < users.length; i++){
    if(users[i] === SearchUser){
        found = true;
        break;
    }
}
if (found){
    console.log("user found!");
}
else{
    console.log("user not found");
}

//question 6
function calculatePrice(price, isMember) {
    if (isMember) {
      return price * 0.8; // 20% discount
    }
    return price;
  }
  
  // Example
  console.log(calculatePrice(100, true)); // 80

  //question 7
  function User(name, age) {
    this.name = name;
    this.age = age;
  }
  
  const user1 = new User("Ali", 25);
  const user2 = new User("Sara", 22);
  
  console.log(user1, user2);

  //question 8
  function BankAccount(owner, balance) {
    this.owner = owner;
    this.balance = balance;
  
    this.deposit = function(amount) {
      this.balance += amount;
      console.log(`Deposited: ${amount}`);
    };
  
    this.withdraw = function(amount) {
      if (amount > this.balance) {
        console.log("Insufficient balance");
      } else {
        this.balance -= amount;
        console.log(`Withdrawn: ${amount}`);
      }
    };
  }
  
  const account = new BankAccount("Ali", 1000);
  account.deposit(500);
  account.withdraw(300);
  console.log(account.balance);

  //question 9
  const cars = [
    { name: "Civic", available: true },
    { name: "Corolla", available: false },
    { name: "City", available: true }
  ];
  
  function showAvailableCars(carList) {
    return carList.filter(car => car.available);
  }
  
  console.log(showAvailableCars(cars));

  //question 10
  const doll = {
    name: "Barbie",
    dress: "Casual"
  };
  
  function changeDress(doll, newDress) {
    doll.dress = newDress;
  }
  
  changeDress(doll, "Party Wear");
  console.log(doll);

  //question 11
  let todos = [];

function addTask(task) {
    todos.push({ task: task });
}

function deleteTask(index) {
    todos.splice(index, 1);
}

function displayTasks() {
    todos.forEach((item, index) => {
        console.log(index + ": " + item.task);
    });
}

// Example
addTask("Study JS");
addTask("Practice Coding");
displayTasks();

deleteTask(0);
displayTasks();

//question 12
let studentss = [
    { name: "Ali", marks: 80 },
    { name: "Sara", marks: 95 },
    { name: "Ahmed", marks: 40 }
];

let topper = studentss[0];
for (let s of studentss) {
    if (s.marks > topper.marks) {
        topper = s;
    }
}
console.log("Topper:", topper);

let failList = studentss.filter(s => s.marks < 50);
console.log("Fail Students:", failList);

//question 13
let cart1 = [
    { item: "Shirt", price: 1000, qty: 2 },
    { item: "Shoes", price: 2000, qty: 1 }
];

let total1 = 0;
for (let product of cart) {
    total1 += product.price * product.qty;
}
console.log("Total1:", total);

function updateQty(itemName, newQty) {
    for (let product of cart) {
        if (product.item === itemName) {
            product.qty = newQty;
        }
    }
}

updateQty("Shirt", 3);
console.log(cart);

//question 14
let movies = [
    { name: "The Loin King", rating: 4 },
    { name: "Cinderella", rating: 2 },
    { name: "Devdas", rating: 5 }
];

let recommended = movies.filter(movie => movie.rating > 3);
console.log("Recommended Movies:", recommended);

//question 15
let studentsss = [
    { name: "Ali", present: true },
    { name: "Sara", present: false },
    { name: "Ahmed", present: true }
];

let count = 0;
for (let s of studentsss) {
    if (s.present) {
        count++;
    }
}
console.log("Total Present:", count);