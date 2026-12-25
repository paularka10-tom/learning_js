//ES6

class User{
    constructor(username, mail, pwd){
        this.username = username
        this.mail = mail
        this.pwd = pwd
    }
    encryptPassword(){
        return `${this.pwd}nn`;
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}
const user1 = new User("paul", "chong@mail","ppop")
console.log(user1.encryptPassword())
console.log(user1.changeUsername())

const chai = User("tea","tea@mail.com", "101010")

// behind the scene

function User(username, email, pwd){
    this.username = username;
    this.mail = mail;
    this.pwd = pwd;
}
User.prototype.encryptPassword = function(){
    return `${this.username.
  toUpperCase()}`         
}
User.prototype.changeUsername = function(){
        return `${this.username.toUpperCase()}`
}
const tea = User("man","mongos@mail.com","010101")
console.log(tea.encryptPassword())
console.log(tea.changeUsername())