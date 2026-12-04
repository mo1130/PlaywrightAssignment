


function week01AssignmentPart1() {
var a=10;
let b=20;
const c=30;

//---------------Redeclaration-------------------

//var can be redeclared
var a=20;

// Error: Cannot redeclare block-scoped variable 'b'.we will get compilationerror.
//let b=30; 

// Error: Cannot redeclare block-scoped variable 'c'.we will get compilationerror.
//const c=40; 

//---------------Reassignment-------------------

//var can be reassigned
a=50;

//let can be reassigned
b=30;

//const cannot be reassigned.we will get runtime error(error message: TypeError: Assignment to constant variable.).
//c=40;

console.log(a);
console.log(b);
console.log(c);

}

//week01AssignmentPart1();


//--------------scope of var,let,const-------------------

var x=10;
function week01AssignmentPart2() {


if(true){ 
    var s=11;
    let n=30;
    const o=40;
}
console.log(s); //S will be accessible inside the function since it is declared using var keyword.So var is called function scope variable.
// console.log(n); // ReferenceError: n is not defined
// console.log(o); // ReferenceError: o is not defined
}
console.log(x); //X will be accessible outside the function since it is declared using var keyword.So var is called global scope variable.

//console.log(n); //N will not be accessible outside the function since it is declared using let keyword.So let is called block scope variable.When we execute we will get runtime error(error message: ReferenceError: n is not defined).
//console.log(o); //O will not be accessible outside the function since it is declared using const keyword.So const is called block scope variable.When we execute we will get runtime error(error message: ReferenceError: o is not defined)

//week01AssignmentPart2();


//--------------Hoisting-------------------

function week01AssignmentPart3() {

console.log(i); //undefined
var i=15; //var is hoisted to the top of the function scope and initialized with undefined.So we will get undefined when we try to access it before initialization.


//console.log(j); //ReferenceError: Cannot access 'j' before initialization.let is hoisted to the top of the block scope but not initialized.So we will get ReferenceError when we try to access it before initialization.
let j=22;

//console.log(k); //ReferenceError: Cannot access 'k' before initialization.const is hoisted to the top of the block scope but not initialized.So we will get ReferenceError when we try to access it before initialization.
const k=33; 
}

week01AssignmentPart3();