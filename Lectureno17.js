// array methods 
let num = [ 1,2,3,4,5,6,7,8,9] 
let b = num.toString()
console.log(b)
console.log(typeof b)
let c= num.join("_")
console.log(c,typeof c)
num.pop()
console.log(num)
// num.push()
let r = num.shift() // it will give first array element and it will modify the new array
console.log(num)
// unshift will add a element to the begining of array
