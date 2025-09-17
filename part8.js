//  let arr = [1, 2, 3, 5, 6]
// function print(el){
//     console.log(el);
// }
// arr.forEach(print);


//or
//  let arr = [1, 2, 3, 5, 6]


// arr.forEach(function(el) { //normal function
//     console.log(el);
// });


// arr.forEach ((el) => {    //arrow function hai
//     console.log(el);
// });


//1

let arr = [
    {
        name: "rahul",
        marks: 89
    },
     {
         name: "neha",
        marks: 79
     }, 
     {
         name: "nitin",
        marks: 69
     },
    ];

    arr.forEach((student) => {
        console.log(student);
    });


    ///map

    let num = [1, 2, 3, 4, 5]
    let double = num.map(function(el)  {
        return el *2;
    });


    let student = [
         {
        name: "rahul",
        marks: 95,
        },
     
        {
        name: "monu",
        marks: 95,
        },

        {
        name: "nitin",
        marks: 95,
        }
    ]
    let cgpa = student.map((el) => {
        return el.marks/10;
    })
      
    //filter
 
    //even
    let newArr = [1, 2, 3, 4, 6, 6, 7, 8, 5, 9, 11, 13];

    let even = newArr.filter((el) => {
         return el % 2 == 0;   // even number ke true return krega  //and odd ke liy false
    });
//odd
    let newArr1 = [1, 2, 3, 4, 6, 6, 7, 8, 5, 9, 11, 13];

    let odd = newArr.filter((el) => {
         return el % 2 != 0;
    });


    //every

   let nums = [1, 3, 4, 2].every((el) => {
          return el % 2 == 0;
    });

    let num1 = [8, 6, 4, 2].every((el) => {
          return el % 2 == 0;
    });



    //reduce

   let num2 = [1, 2, 3, 4];
   let finalVal = num2.reduce((res, el) => res + el);
   console.log(finalVal);

   //maximum

//    let arr1 = [1, 2, 3, 4]
// //    let max = -1;
//    for(let i = 0; i<arr1.length; i++){
//     if(max < arr1[i]){
//         max = arr1[i];
//     }
//    }
//    console.log(max);



//default value

function sum(a, b = 3){
    return a + b;
}

sum(2);



//Spread(array literals)

let odd1 = [1, 3, 5, 7, 9, 11];
let even1 = [2, 4, 6, 8, 10, 12];

let newarr1 = [...even1, ...odd1];

//spread (object literals)
let data = {
    email: "nehamaurya@gmail.com",
    password : "abcd",
};
let dataCopy = {...data, id: 123};


//rest

function sum (...args){
    for(let i = 0; i<args.length; i++){
        console.log("you gave us: args[i]");
    }
}

//destructuring
let names = ["tony", "bruce", "steve", "peter"];
let [winner, runnerup] = names;
// console.log(winner, rennerup);
console.log(winner, ...names);