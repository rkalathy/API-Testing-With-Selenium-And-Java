//IN JS, we have five different types of methods:

//1. Function Declaration
//2. Function Expression
//3. Arrow Function
//4. Default Parameters
//5. Callback Functions

//1. Named Function or a regular function

function sumOfNumbers(a,b)
{
    return a+b;
}

console.log(sumOfNumbers(10,50));

//2. Function Expression

let multiplyNumbers=function productOfNumbers(a,b)
{
    return a*b;
}

console.log(multiplyNumbers(10,20));

//Default parameters is nothing, we assign a default value for the argument
//If we are passing any value then it will take that as an argument else it will take the default value
let greetMessage=function greetPeople(firstName = "Pope")
{
    console.log("Hello: "+firstName);
}

console.log(greetMessage());

//3. Anonymous Function

let mathmeticalOperations=function(a,b)
{
    return a+b-(a*b);
}

console.log(mathmeticalOperations(50,40));

//4. Arrow Function --> Concise way of handling anonymomus functions
let squareOfNumber= (a) => a*a;
let cubeOfNumber = (a) => a*a*a;

console.log(squareOfNumber(40));
console.log(cubeOfNumber(20));

// console.log(mathmeticalOperations(100,300));

//5. Callback Functions -> Calling another function as an argument to another function, which is then invoked inside the function

function calculateValues(a,b, operation)
{
    return operation(a,b);
}

let b=calculateValues(40,50,multiplyNumbers);
let c=calculateValues(30,20,sumOfNumbers);

console.log(b);
console.log(c);
