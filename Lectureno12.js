let marks = {
    harry : 9,
    zain : 10,
    ali : 20,
}
for (let i=0;i<Object.keys(marks).length;i++){
    console.log("the marks of"+ Object.keys(marks)[i]+"are"+ marks[Object.keys(marks)[i]])
}

/// 
for (let key in marks){
    console.log("the marks of"+key+"are"+marks[key])

}

///
let cn = 4;
let i 
while(i!=cn){
    i=prompt("Enter a number")
    console.log("try again!")
}
console.log("you have entered a correct no!")

///
const mean = (a,b,c,d)=>{
    return((a+b+c+d)/4)
}
console.log(mean(4,5,6,7))
