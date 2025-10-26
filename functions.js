//named function
function demo(){
    return "hi";
}

//anonimous function
let a=function (){
    return "hi";
}
console.log(a());

//function expression
let b=function add(){
    return "hi";
}
console.log(b());
//OR
let c=function(){
    return "hello"
}
console.log(c());

//call back function
function add(a,b)
{
    console.log(a)
    a()
}
add(function()
{
    console.log("demo")
},3);

//higher order function
function sub(c,d)
{
    console.log(c)
    c()
}
sub(function()
{
    console.log("subtract")
},3);

