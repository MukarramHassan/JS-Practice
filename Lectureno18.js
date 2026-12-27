// more array methods 
let num = [1,2,3,4,5,6,7,8,9,0]
let num1 = [11,12,13,14,15,16,17,18,19]
console.log(num.length)
delete num[0]
console.log(num)
console.log(num.length)
// delete a num from array donot chnage its length
let newArray = num.concat(num1)
console.log(newArray)
console.log(num,num1)

let compare = (a,b)=>{
    return a-b
}
num.sort(compare)
num.reverse()

// splice and slice 

num.splice(2,3,1021,1022,1023)
console.log(deletedValues)
