// prime number checker 


// function isPrime(num){
//     if (num <= 1) {
//         return false
//     }
//     for (let index = 2; index < num; index++) {
//        if (num % index === 0) {
//         return false
//        }
//     }
//     return true
// }

// console.log(isPrime(7)) 


// =========================================


// function isEven(num){
//     if(num % 2 === 0){
//         return true
//     }else{
//         return false
//     }
// }
// console.log(isEven(2)) 


// function isOdd(num){
//     if(num % 2 === 0){
//         console.log("Even Number")
//     }else{
//         console.log("Odd Number")
//     }
// }
// isOdd(89)


// ==============================

// // check palindrome

// function palindrome(str){
//     return str.split("").reverse().join("")
// }


// console.log(palindrome("usama"))


// // slice


// let array = [3,6,8,23,56,12]

// let  result = array.slice(-1)
// console.log(result)



// Problem: Given an array of student objects:
// 1. Passed students filter karo.
// 2. Average marks calculate karo.
// 3. Students ko marks ke according descending order mein sort karo.

// let students = [
//     { id: 1, name: "Usama", marks: 85 },
//     { id: 2, name: "Ali", marks: 45 },
//     { id: 3, name: "Ahmed", marks: 75 },
//     { id: 4, name: "Hassan", marks: 90 },
//     { id: 5, name: "Bilal", marks: 35 }
// ];

// // 1. filter pass student 

// let passedStudent = students.filter((stu)=>{
//     return stu.marks>50
// })

// // 2. find average

// let totalMarks = students.reduce((acc, stu)=>{
//     return acc + stu.marks
// },0)
// let avg = totalMarks/students.length

// const sortArray = [...students].sort((a,b)=>{
//     return b.marks - a.marks
// })

// console.log("pass student",passedStudent)
// console.log("average",avg)
// console.log("sort array",sortArray)
// console.log("simple array",students)



// find maximum number


// let array = [1, 3, 5, 1, 78, 34, 90, 4, 3]

// let largeNumber = [...array].sort((a,b)=> b-a);
// console.log(largeNumber[0])
// let largestNumber = array[0]
// for (const num of array) {
//     if(num > largestNumber){
//         largestNumber = num
//     }
// }

// console.log("largest number is :", largestNumber)

// let smallNumber = array[0];

// for (let index = 0; index < array.length; index++) {
//     if(array[index]< smallNumber){
//         smallNumber = array[index]

//     }

// }
// console.log("small number is :",smallNumber)

// let sum = array.reduce((acc, curr)=>{
//     return acc+curr
// },0)
// console.log("array sum", sum)

// let evenNumber = array.filter((num)=>{
//     return num%2===0
// })
// console.log("even number",evenNumber)

// let squareNumber = array.map((num)=>{
//     return num*num
// })
// console.log("square of every number",squareNumber)


// const unique = new Set(array)
// const newarray = [...unique]
// console.log("unique array",newarray)
// // const index = array.indexOf(343)
// const index = array.findIndex((s)=> s===34)
// console.log("index of 3 is :",index)

// const object = {
//     name: "usama",
//     email: "usama@gmail.com"
// }

// console.log("name:",object.name, "email", object.email)

// let arr1 = [34,56,1];
// let arr2 = [2,3,4]
// const arr3 = [...arr1, ...arr2]
// console.log(arr3)


// let fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];

// let countMap = new Map()

// for (let element of fruits) {
//     if(countMap.has(element)){
//         countMap.set(element,countMap.get(element)+1)
//     }else{
//         countMap.set(element,1)
//     }

// }
// console.log("Count Map:", countMap)

// function demo() {
//     var city = "Faisalabad";
//     let count = "Pakistanojo";

//     if (true) {
//         var country = "Pakistan";
//         console.log(count); // Faisalabad

//     }

//     console.log(city);
//     console.log(country);
// }

// demo();

//  console.log(name);

//     // let name ;
//     // const name = "Usama";
//     var name = "Usama";

//     console.log(name);


// Aik global variable banao aur function ke andar access karo.

// let name = "usama"
// function getName() {
//    console.log(name);
// }
// getName()

// [ ] Function ke andar let variable banao aur bahar access karke dekho.

// function accessLetVariable() {
//    let name1 = "usama"
// }
// console.log(name1)

// if block mein var, let aur const declare karke compare karo.

// if (true) {
//    var one = 1;
//    let two = 2;
//    const three = 3
// console.log("all three let const and var are accessible here")
// }
// console.log("only var are accessible here let and const variable gives refrence error because var is a function scope and let and var is a block scope variable")


// [ ] var ki hoisting ka example banao.

// console.log(abc);
// var abc = 5;

// [ ] let aur const ki TDZ demonstrate karo.
// start tdz zone
// console.log(constvariable)
// console.log(letvariable)

// let letvariable = 5;
// let constvariable = 52;
// end tdz zone

// dec()
// expression()

// function dec(){
//    console.log("hello ")
// }

// let expression = function(){
//    console.log("hello function expression")
// }



// function Counter(){
//    let count = 0
//     function increment(){
//       count++;
//       return count;
//    }
//    return increment
// }

// const incre = Counter()
// console.log(incre())
// console.log(incre())
// console.log(incre())

// function BankAccount(amount){
//    let balance = amount;
//    return{
//     deposit(amount){
//       balance += amount;
//       return balance;
//    },
//     checkBalance(){
//       return balance;
//    }
//    }
  
// }

// const depo = BankAccount(1000)
// console.log(depo.deposit(500))
// console.log(depo.checkBalance())

// function outer() {
//     let a = 10;

//     return function inner() {
//         a += 5;
//         console.log(a);
//     };
// }

// const fn = outer();
// fn();
// fn();
// fn();

// const user = {
//     name: "Usama"
// };

// // console.log(Object.getPrototypeOf(user));
// console.log(user.__proto__);

// (function() {
//     console.log("I am immediately executed");
// })();


// function returnEven(array){
// return array.filter((num)=> num%2===0)
// }

// console.log(returnEven([1, 2, 3, 4, 5, 6, 7, 8]))


// function Counter(){
//    let count = 0;
//    return function(){
//       count++;
//       console.log(count)
//    }

// }

// const increment = Counter();
// increment()
// increment()
// increment()
// increment()

// let array = [10, 20, 30, 40, 50];
// let total = array.reduce((acc, curr)=>{
//    return acc+curr
// },0)
// console.log(total)
// console.log(array.at(5))


const object = {
   name: "usama",
   email: "usama@example.com"
}
console.log(object)