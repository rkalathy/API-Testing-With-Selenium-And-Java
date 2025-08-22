//Object is nothing a combination of key value pairs
//Key value will be stored in the form of a string
//Value can have any data types

let person = {
    firstName:"Shilpa",
    age:40,
    designation:"QA Tester"
}

console.log(person);
console.log(person.age); //Accessing the properties of an object
console.log(person.designation);
console.log(person.firstName);

person.salary=50000; //Adding a new property to the JS Object

console.log(person);

//If we are trying to access a property which does not exist in the object, it prints undefined
console.log(person.address);

person.address = {
    state:"Brooklyn",
    country: "USA"
}

console.log(person);

//Convert the JS Object to JSON
console.log(JSON.stringify(person));

//From ES6 onwards, if we want to declare multi-line strings we can use the concept of template literals

let apiBody=`{
  "libraryName": "City Central Library",
  "location": {
    "address": "123 Main Street",
    "city": "Metropolis",
    "zipCode": "12345"
  },
  "books": [
    {
      "bookId": "B001",
      "title": "The Great Adventure",
      "genre": "Fantasy",
      "publicationYear": 2020,
      "author": {
        "authorId": "A001",
        "firstName": "Alice",
        "lastName": "Smith",
        "nationality": "American"
      },
      "borrowingHistory": [
        {
          "borrowerId": "U001",
          "borrowDate": "2023-01-15",
          "returnDate": "2023-01-29"
        },
        {
          "borrowerId": "U003",
          "borrowDate": "2024-03-10",
          "returnDate": null
        }
      ]
    },
    {
      "bookId": "B002",
      "title": "Mystery of the Old House",
      "genre": "Mystery",
      "publicationYear": 2018,
      "author": {
        "authorId": "A002",
        "firstName": "Bob",
        "lastName": "Johnson",
        "nationality": "British"
      },
      "borrowingHistory": [
        {
          "borrowerId": "U002",
          "borrowDate": "2023-05-20",
          "returnDate": "2023-06-05"
        }
      ]
    }
  ],
  "members": [
    {
      "memberId": "U001",
      "name": "Charlie Brown",
      "memberSince": "2022-11-01"
    },
    {
      "memberId": "U002",
      "name": "Lucy Van Pelt",
      "memberSince": "2023-04-10"
    },
    {
      "memberId": "U003",
      "name": "Snoopy",
      "memberSince": "2024-02-14"
    }
  ]
}
`;

let jsObject=JSON.parse(apiBody);

console.log(jsObject);

//Removes that particular key value from the object
delete jsObject.location;

console.log("=================================================================================================================");

console.log(jsObject);

console.log("=================================================================================================================");

let users= {
    address:"Address"
}
Object.freeze(users); //Preventing any further modifications of the object.
//Prevents addition or removal of any properties. Making the object completly immutable

users.phoneNumber=532095325;

console.log(users);