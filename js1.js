// let fn1= function(){
//     console.log("hello")
// }

// fn1()

// function hello(){
//     console.log("hello")
// }

// hello()

// const arrow = ()=>{
//     console.log("hello")
// }
// arrow()


// // const arr=[1,3,4]
 
// // arr=arr.filter(()=>{})

// (function fn1(){
//     console.log("hello")
// })();

//default
function test1(a=10,b=12) {
   
  return console.log(a+b);
  console.log("Unreachable"); // never runs
}

test1()

//formal 
function test(a,b){
   a=20
   b=10
  return console.log(a+b);
  console.log("Unreachable"); // never runs
}

test()

//actual parameters
function n (name){
console.log("hi"+name)
}
n("g")

 
//hof
function fun() {
    console.log("Hello, World!");
}
function fun2(action) {
    action();
    action();
}

fun2(fun);

// callback 
function dis (v,callback){
    callback("h1"+ v)
}
dis("hello", function(re){
    console.log(re)
})


let a = 10
let b= a+"string"
console.log(b , typeof b)


let aee = [1,2, 3, 4]

aee.forEach(a=>{
    console.log(a)
})

aee.reduce()