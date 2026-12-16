///let Name = "joker    "
//let Class = "batman "
// creating methof
//console.log(Name.truelength);

let Heros = ["thor","antman"]
let heroPower = {
    thor: "thunder",
    antman: "size",
    getThorPower: function(){
        //console.log(`Thor power is ${this.thor}`);
        
    }
}
Object.prototype.arka = function(){
    //console.log(`arka is in all objects`)
}
Array.prototype.Iamarka = function(){
    //console.log("Arkas pc")
}
heroPower.arka();
Heros.arka();

//heroPower.Iamarka();
Heros.Iamarka();


//inheritance

const User = {
    name: "arka",
    mail: "arka@mail.com"
}
const Teacher = {
    Video: true
}
const TeachSupp= {
    isPresent: false
}
const TASupp ={
    makeAssign: 'JS Assign',
    parttime: false,
    __proto__: TeachSupp
}
Teacher.__proto__ = User

// modern syntax
Object.setPrototypeOf(TeachSupp, Teacher)

/////
let User2 = "Arka     "
String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length: ${this.trim().length}`)
} 
User2.trueLength()
"tutesh".trueLength()
"alexandr".trueLength()