 // chapter no 02 practice set
 let age = prompt("what is your age?")
if(age>10 && age<20){
    console.log("this is a valid age")
}
else {
    console.log("this is an invalid age")
}

/// switch case statement 
let age1 = prompt("what is your age?")
switch (age1){
    case 12:
        console.log("your age is 12 years")
        break;
       case 13:
        console.log("your age is 13 years")
        break;
         case 14:
            console.log("your age is 14 years")
            break;
            default:
                console.log("your age is not special")

}

// no dvisble by 2 and 3 or not
 let num = prompt("what is your age?")
  num = Number.parseInt(age)
  if(num%2==0 && num%3==0 ){
    console.log("your no is dicvisible ny 2 and 3")  
  }
  else {
    console.log("your no is not devisible by 2 and 3")
  }

  ///// no is divisible by 2 or 3

  let num11 = prompt("what is your age?")
  num11 = Number.parseInt(age)
  if(num11%2==0 && num11%3==0 ){
    console.log("your no is dicvisible ny 2 and 3")  
  }
  else {
    console.log("your no is not devisible by 2 and 3")
  }

let c = age > 18?"you can drive":"you cannot drive"
console.log(c)