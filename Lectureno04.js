console.log("primitive and non-promitive datatypes!")
let a = null;
let b = 345;
let c = true;
let d = BigInt("567") + BigInt("3")
let e = "Harry"
let f = Symbol("i am a nice system")
let g = undefined
console.log(a,b,c,d,e,f,g)
console.log(typeof d)

/// OBJECTS non-primitive

const item ={
    "Harry":true,
    "Shubh":false,
    "Lovish":67,
    "Rohan":undefined
}

console.log(item["Harry"])