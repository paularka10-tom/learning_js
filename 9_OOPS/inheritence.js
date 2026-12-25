
class User{
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log((`USERNAME ${this.username}`))
    }
}
class Teacher extends User{
    constructor(username, mail, pwd){
        super(username)
        this.mail = mail;
        this.pwd = pwd
    }
    addCourse(){
        console.log((`A new course by ${this.username}`))
    }

}
const chai = new Teacher("bantu","mail","3333")
chai.addCourse()
const coffe = new User("maxi")
// coffe.addCourse()  -- invalid
coffe.logMe()
console.log(chai instanceof Teacher)
console.log(chai instanceof User)