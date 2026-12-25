class User{
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`${this,username} logged in`)  
    }
    static creatId(){
        return `125`
    }
}
class Teacher extends User{
    constructor(username, mail){
        super(username)
        this.mail = mail
    }
}
const arka = new User("moesh")
//console.log((arka.creatId))

const hoe = new Teacher("man")
console.log(hoe.logMe)