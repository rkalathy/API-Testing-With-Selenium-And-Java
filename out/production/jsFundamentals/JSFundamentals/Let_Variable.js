//let is part of ES6 recommendations to declare a variable
//ES6 is established in the year 2015

//Problems of using var:

//1. We can redeclare a variable

var a=50;
console.log("Old value of a is: "+a);

var a=70;
console.log(a);

//2. Hoisting is possible with var keyword
    //Before declaring a variable, we are able to call that variable

console.log(b);
var b=50;
console.log(b);

//Let is a block scoped variables meaning the variables can be accessed within that block only

function checkAge()
{
    let age=19;
    if(age>18)
    {
        let votingStatus="Eligible to Vote";
        var b1=100;
        // console.log(votingStatus);
    }

    // console.log(votingStatus); //Trying to access a let variable outside of the block
    console.log(b1);
}

checkAge();

//Let variables cannot be redeclared
// let h=100;
// let h=102;

//Let variables cannot be hoisted
// console.log(o); //Throws Reference Error stating 'o' cannot be accessed before initialization
// let o=400;