
// array
let fruits =["apple, orange"];

fruits.push("23");

// object

let person={
    name:"masum",
    age:28,
    ismarried:false,
};

person.age=40;


//union type array
let mixed:(number|string)[]=[];

mixed.push(30);
mixed.push("masum");


//

let engineer:object;

engineer={
    name:"masum",
    age:28
}


//  or


let doctor: {
    name:string;
    clg:string;
    age:number;
    adult:boolean
};

doctor = {
    name:"nahid",
    clg:"dhaka medical clg",
    age:29,
    adult:true

};

