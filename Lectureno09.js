// loops in js
for(let i=0; i<10;i++){
    console.log("for loop")
} 
let sum=0
let n = prompt("Enter The Value Of N")
n = Number.parseInt(n)
for( let i = 0;i<n;i++){
    sum=i+1;
}
console.log("sum of first"+n+"natural numbers is"+sum)

// for in loop
let dict ={
    ali:40,
    saira:20,
    moiz:31,
}
for (let a in dict){
    console.log(a)
}
/// for in loops also work in 
// in for of loop object should be iterble
 for(let a in dict){
    console.log(a)
 }
 