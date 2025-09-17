// object literals

const student = {
    name : "neha",
    age : 23,
    marks : 78.4

};

const item = {
    price: 100.99,
    discount: 50,
    colors: ["red", "pink"]
}

const student1 = {
     name: "rahul",
     age: 23,
     marks: 89.3,
     city: "delhi"
}

const classInfo = {
    rahul:{
        grade : "A+",
        city: "mumbai"
    },

    neha:{
        grade : "A",
        city: "noida"
    },

    monu:{
        grade : "o",
        city: "delhi"
    }
}

const classInfo1 = [
    {
        name: "rahul",
        grade : "A+",
        city: "mumbai"
    },

    {
        name: "neha",
        grade : "A",
        city: "noida"
    },  
];


const max = prompt("enter your max number");
const random = Math.floor(Math.random() * max) + 1;
let guess = prompt("guess the number");
while(true){
    if(guess == "quit"){
        console.log("user quit");
        break;
    }

    if(guess == random){
        console.log("you are right congrats!! random number was", random);
        break;
    } else if(guess < random){
        guess = prompt("hint: your guess was too-small please try again");
    }
    else{
        guess = prompt("hint: your guess was to large. please try again")
    }
}


// const min  =  prompt("enter your age");
// const random = Math.floor(Math.random()*min)+1;
// let guess = prompt("guess tha age");
// while(true){
//     if(guess == "quit"){
//         console.log("you are quit");
//         break;
//     }
//     if(guess == random){
//         console.log("you are right congrats!!")
//     }
//     else-if(guess < random){///////////////////////////////////////
//        guess = prompt("your guess was to small please try again ")
//     }
//     else{
//         guess = prompt("your guess was to large please try again ")
//     }
// }