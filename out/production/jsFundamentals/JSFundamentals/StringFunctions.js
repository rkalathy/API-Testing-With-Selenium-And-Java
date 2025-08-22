let s1="Hello World";

console.log(s1);

//Prints the length of the string
console.log(s1.length);

//Prints the string in capital letters
console.log(s1.toUpperCase);

//Prints the string in small letters
console.log(s1.toLowerCase);

//Checks if the string contains the word 'World'
//Returns true if the condition is satisfied else it returns false
console.log(s1.includes("World"));

//Prints the string starting from 4th index position to 8th index position
//Inclusive of starting index position and exclusive of end index position
console.log(s1.slice(4,8));

//Prints the string starting from 9th index position till last
console.log(s1.slice(9));

s1="Today we are learning Javascript and javascript is weird";

//Only the first occurernce of the JS will be replaced
console.log(s1.replace("Javascript","Typescript"));

//All the occurernces of the JS will be replaced
console.log(s1.replaceAll("Javascript","Typescript"));

//Prints the character at 3rd Index Position
console.log(s1.charAt(3));

//IN JS we can declare the string within single inverted commas or double inverted commas

