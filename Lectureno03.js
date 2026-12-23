console.log("var, let, const")
// var is globally secoped but let and const are bloack scopped
{
    var b = "mukarram"
    console.log(b)

    let a = "ali"
    console.log(a)
}
console.log(b)

const author = "zain"
// author = "ali"
 console.log(author)
// const cannot be redeclared 

//console.log(a) 
// let cannot be redeclared 
// var can be redeclared 
