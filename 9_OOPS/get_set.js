class User{
    constructor(mail, pwd){
        this.mail = mail;
        this.pwd = pwd
    }
    get mail(){
        return this._email.toUpperCase()
    }
    set mail(value){
        this._email=  value
    }
    get pwd(){
        return `${this._pwd}arka`
    }
    set pwd(value){
        this._pwd = value
    }
}
const berry = new User("kalesh@mail.in","ccc")
console.log((berry.mail))