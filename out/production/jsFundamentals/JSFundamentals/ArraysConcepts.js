//Here we do not have the concept of static arrays like JAVA
//Here arrrays are dynamic in nature.

//They increase or decrease their size accordingly
//Accepts multiple types of data

let arr=[1,2,3,4,5];
console.log(arr);

let expectedValue="4";

// == means they will just the values present in the variables
// === means they will check the values as well as the type of the variable
for(let i=1;i<arr.length;i++)
{
    if(arr[i]===expectedValue)
    {
        console.log("Value is found");
    }
}

arr=[true, 400.25,50,-104,"Samples"];

console.log(arr);

//for..of loop is used to iterate over the array
for(let a of arr)
{
    console.log(typeof a); //It will print the data type of each and every value
}

console.log("====================================================================================================");

//If we are trying to access a value that is beyond the given size of the array then it will print undefined
console.log(arr[1000]);

console.log("====================================================================================================");

arr=[50,400,20,-100,10];

//Takes the values starting from 2nd index position to fourth position
console.log(arr.slice(2,4));

//Takes the values starting from 1st index position
console.log(arr.slice(1));

console.log(arr);

console.log("====================================================================================================");

arr=[];

arr=[2,4,5,1,10];

console.log("====================================================================================================");

arr[5]=500;

console.log(arr);

console.log("====================================================================================================");

//.push() is nothing but adding the values at the end of the array

arr=[ 2, 4, 5, 1, 10, 500 ]
arr.push(30);

console.log(arr);

//.pop() is nothing but removing a value at the end of the array

let value=arr.pop();
console.log("value Removed is: "+value);

console.log(arr);

//.unshift() is nothing but adding the values at the start of the array

arr.unshift(500,1000,1500,2000,3000);

console.log(arr);

//.shift() removes the value at the start

value=arr.shift();

console.log(arr);



