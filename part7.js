const student = {
    name: "neha",
    age:  23,
    English: 84,
    math: 56,
    phy: 67,
    getAvg(){
    let avg = (this.English + this.math + this.phy)/3;
    console.log(avg);
 }
}

function getName(){
    name: "neha";
    console.log( `what is  your name ${this.name}`);
}


function getName(){
    console.log(this);
}


console.log("hello");
console.log("hellow");
try{
    console.log(a);

} catch{
     console.log("caught an error a is not define")
}

console.log("hello2");


//arrow function

const sum = (a, b) => {
    console.log(a + b);
};

const cube = (n) => {
    console.log(n*n*n);
}

//set timeout

console.log("hi there");
setTimeout(() => {
    console.log("neha maurya");
}, 4000);
console.log("welcome to");



setTimeout(() => {
    console.log("RAHUL");
}, 2000);
console.log("neha maurya")


//setinterval

// let stop = setInterval(() => {
//     console.log("neha")
// } , 3000);

// let id1 = setInterval(() => {
//     console.log("jason is good boy");
// }, 2000);
// console.log("radha");

const stu = {
    name: "neha",
    marks: 78,
    prop: this
}

