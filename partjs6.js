// function hello (){
//     console.log("hello");
// }
// hello();
// hello();

// function printName(){
//     console.log("neha maurya")
// }
// printName();
// printName();
// printName();


// function printloop(){
//     for(let i=1; i<= 5; i++){
//         console.log(i);
//     }
// }
// printloop();

// function isAdult(){
//     let age = 19;
//     if(age >= 18){
//         console.log("you are Adult")  
//     }else{
//         console.log("your are not Adult")
//     }
// }
// isAdult();
// //5
// function functionName(name, age){
//     console.log(`${name}  age is${age}`);
// }
// functionName("neha", 24);
// functionName("rahul", 25);
// //6

// function sum (a, b){
//     return a +b;
//     console.log(sum);

// }
// // console.log(sum(sum(1,2),3));
// //8
// function sum1(a, b){
//     console.log("hello");
//         console.log("hello");
//         return a + b;
// }
// console.log(sum(sum(1, 2),3));
// //7
// function isAdult(age){
//     if(age >= 18){
//         return "you are Adult";  
//     }else{
//         return "your are not Adult";
//     }
// }
// console.log("bye bye");


//function scope//
// let sum = 54;
// function calSum(a, b){
//     let sum = a + b;
//     console.log(sum);
// }
// calSum(1, 2);
// console.log(sum);


//block scope
// {
//     let a = 25;
//     console.log(a);
// }

// {
//     const b = 26;
//     console.log(b);
// }

//lexical scope

// function outerFun (){
//     let x = 5;
//     let y = 7;
//     function innerFunc(){
//         // let a = 23;//
//         console.log(x);
//         console.log(y);
//     }
//     // console.log(a); /// //ese print krna posible nhi h//
//     innerFunc();
// }


//function expression//

// let hello = function(){
//     console.log("namaste");
// }

//higher order function

function multipleGreet(func, count){
    for(let i =1; i<=count; i++){
        func();

    }
}
let greete = function(){
    console.log("hello");
}
multipleGreet(greete, 4);

//3

function oddOrEventFactory(request){
    if(request == "odd"){
        // let odd = function(n){
        //      console.log(!(n%2 == 0));
        // }
        return function(n){
            console.log(!(n%2 == 0));
        }
        // return odd;
    }
        else if(request == "even"){

        //      let even = function(n){
        //      console.log((n%2 == 0));
        // }
            return function(n){
                console.log(n%2 == 0);
            }

            // return even;
        } else{
            console.log("wrong request");

        }
}


//4

let calculator = {
    add(a, b){
        return a + b;
    },
     sub(a, b){
        return a - b;
    },

     mul(a, b){
        return a * b;
    }
};

//practice Q 1

function printPoem (){
    console.log("Twinkle Twinkle little star")
    console.log("how I wonder what you are")
}

printPoem();

//practice Q 3


function rand(){
   let   rollDice = (Math.floor(Math.random() * 6) + 1);
console.log(rollDice);
}

rand();


//practice Q 4
function calcAvg(a, b, c){
    let avg = (a+b+c)/3;
    console.log(avg);
}

calcAvg(2, 3, 4);

//practice Q 5

function table(n){
    for(let i=n; i<=n*10;  i+=n){
     console.log(i);
    }
}
table(3);

//practice Q 6


function getSum(n){
    let sum = 0;

    for(let i=1; i<= n; i++){
        sum = sum + i;
    }
    return getSum;
}

//practice Q 7

let str = ["hi", "hello", "bye", "neha"];

function concat(str){
    let result = "";

    for (let i = 0; i<str.length; i++){
        result += str[i];
    }
    return result;
}

//practice Q 8


let greet = "hello"; //global scope

function changeGreet(){      //function scope
    let greet = "namaste";
    console.log(greet);

    function innerGreet(){     //lexical scope //innerGreet kahi call nhi kiya gya h
        console.log(greet);
    }
}

console.log(greet);
changeGreet();





















