function mult(num) {
    return num*10;
}
mult.power = 2
console.log(mult(9));
console.log(mult.power)
console.log(mult.prototype)

function creat(username, marks){
    username = this.username
    marks = this.marks
}
console.log(creat("natsdya", 90))

creat.prototype.increment = function(){
    this.score++;
}
creat.prototype.printme=function(){
    console.log(`score is ${this.score}`)
}
const ch = new creat("chai",90);
const th = new creat("tea",190);

ch.printme()