console.log("har\"".length)
/////
const sentence = `the quick brown fox jumps over the lazy dog`;
const word = `fox`;
console.log(`the word"${word}" ${sentence.includes(word)? `is`: `is not`} in the sentence`);
////
let str2 = "please give rs 2000"
let ammount = str2.slice("please give rs".length)
console.log(typeof ammount)

//// 
let friend = "ali murtaza"
friend[4]="R"
console.log(friend)//// string is immutable