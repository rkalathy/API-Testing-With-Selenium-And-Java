//Three Types of variable we have in JS:
//let,var,const

//Primitive Data Types in JS:
//1. Number
//2. Boolean
//3. String
//4. undefined
//5. null
//6. BigInt (Storing a large set of numbers)

//Non Primitive Data Types:
//1. Object
//2. Array
//3. Function
//4. Interface
//5. Enum
//6. Class

//Three Different scope in JS:
//1. function scope
//2. block scope
//3. Global scope

//IN JS we do not mention the data type of any variable. It will automatically decide at the run time which value to be taken

//var is old way of declaring the variables which is having functional scope 
//Functional scope is nothing but the variable is visible within the method only.
//Suppose if we are declaring the var within the file but not within the function, then that particular variable is visible within that file only
//If we are trying to access the value outside of the method it throws Reference Error
var a=40;

console.log(a);

var firstName;
//Function is equivalent to a method in JS
function greet()
{
    var firstName="Hilan"
    console.log('Hello '+firstName+" How are you??");
}

greet(); //Call THE JS Method

//Trying to access the variable outside of the function
console.log(firstName); //Throws an error if we are trying to access a variable outside of a function

