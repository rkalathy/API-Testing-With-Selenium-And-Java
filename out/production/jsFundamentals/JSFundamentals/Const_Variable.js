//Const is a block scoped variable which cannot be changed once declared

function areaOfCircle()
{
    const PI=3.14;
    let radius=10;

    console.log(PI*radius*radius);

    // PI=3.20; //Value cannot be changed for const data types
}

areaOfCircle();
console.log(PI);

//Const Variables cannot be redeclared and reassigned
//Const variables cannot be hoisted