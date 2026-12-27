// alert,prompt&confirm

alert("hello your script works!")
// we can also add defualt value in the prompt!
let a = prompt("enter the value of a!")
a =  Number.parseInt(a)

document.write(a)

alert("you have entered a type of"+(typeof a))

let write = confirm("Do you want it to write on page?")
if(write){
    document.write(a)  
} else {
    decodeURIComponent.write("please allow me to write!")
}


