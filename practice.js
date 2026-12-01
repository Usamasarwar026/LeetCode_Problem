// let num = 1;
// let a = prompt("enter the word");
// console.log(a);

// let city = ["fsd", "lhr", "karachi", "islamabad"];

// const c = city.pop()
// const c = city.push("nigeria")
// const c = city.shift()
// const c = city.unshift("nigeria")
// const c = city.splice(2,"silakot","smd")
// const c = city.splice(2,1,"silakot","smd")
// const c = city.slice(2,3)

// console.log(c);
// console.log("city",city)


// let city = ["fsd", "lhr", "karachi", "islamabad"];

// for (let index = 0; index < city.length; index++) {
//     const element = city[index];
//     if (element === "islamabad") {
//         console.log("good match at index",index)
//     }else{
//         console.log("bad match")
//     }
// }

// var firstNames = ["BlueRay ", "Upchuck ", "Lojack ", "Gizmo ", "Do-Rag "];
// var lastNames = ["Zzz", "Burp", "Dogbone", "Droop"];
// var fullNames = [];
// for
//     (var i = 0; i < firstNames.length; i++) {
//     for
//         (var j = 0; j < lastNames.length; j++) {

//         fullNames.push(firstNames[i] + lastNames[j]);

//     }

// }

// console.log("name", fullNames)




// var usama;
// console.log(usama)

// var x = 10;

// {
//     var x = 20;
//     console.log(x);
// }

// console.log(x);

// let name = "Usama";

// function greet() {
//     let message = "Hello";
//     console.log(name);
//     console.log(message);
// }

// greet();

// console.log(name);
// console.log(message);



// let a = 10;

// function first() {
//     let b = 20;

//     function second() {
//         let c = 30;

//         console.log(a);
//         console.log(b);
//         console.log(c);
//     }

//     second();

//     console.log(a);
//     console.log(b);
//     console.log(c);
// }

// first();


// console.log(s);
// var s = 35 ;


// console.log("5" + 2);
// Aik variable age banao aur check karo ke user adult hai ya minor.
// let age = prompt("Enter your age:");
// if (age >= 18) {
//     console.log("You are an adult.");
// } else {
//     console.log("You are a minor.");
// }

// "250" string ko number mein convert karo aur uska type print karo.
// let num = "250"
// number = Number(num)
// console.log(typeof number)


// Aik program likho jo check kare ke value truthy hai ya falsy.
// let name = "usama"
// if(name){
//     console.log("value is truthy")
// }else{
//     console.log("value is falsy")
// }

// let username = ""
// if(username){
//     console.log(`welcome ${username}`)
// }else{
//     console.log(`please enter the username`)
// }

// console.log(1 + "2" + 3);
// console.log(1 + 2 + "3");
// console.log(true + 1);
// console.log(false + "5");
// console.log([] == false);
// console.log([] === false);

// function calculate(a, b, callback) {
//     let result = a + b;

//     callback(result);
// }

// calculate(10, 20, (answer) => {
//     console.log(answer);
// });

// greet();

// function greet() {
//     console.log("Hello Usama");
// }

// let sum = function (a, b) {
//     return a + b
// }
// console.log("sum of a and b is :", sum(2, 5))

// const sum = (a,b)=> a+b
// console.log(sum(2,4))

// function usama(a,callback){
//     console.log(`welcome ${a}`)
//     callback()
// }

// function welcome(){
//     console.log(`welcome to javascript`)
// }
// usama("usama",welcome)


// let arr = [1,4,8,2,0,4,8]

// let newarray =arr.map((p)=>{
//     return p*2
// })
// console.log(newarray)

// let nums = [1, 2, 3];

// let result = nums.forEach(n => n * 2);

// console.log(result); // undefined



// let student = {
//     name: "Usama",
//     age: 22
// };

// console.log(student.name);
// console.log(student.age);

// let cart = [
//     {
//         name: "iphone",
//         price: 3000
//     },
//     {
//         name: "handfree",
//         price: 300
//     },
//     {
//         name: "computer",
//         price: 5000
//     },
    
// ]

// cart.forEach((p)=>{
//     console.log("cart  object is ",p)
// })
// const totalPrice = cart.reduce((acc, curr)=>{
//     return acc + curr.price
// },0)

// console.log(`the total price of all product is ${totalPrice}`)