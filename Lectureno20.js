let arr=[45,23,21]
// arrray map method it returns a new array
let a = arr.map((value,index,array)=>{
   console.log(value,index,array)
   return value+1
})
console.log(arr)
console.log(a)

arr.filter((a)=>{
    return a<10
})
console.log(arr)
////ray give sum of ar
arr.reduce(()=>{
       return h1+h2
})
