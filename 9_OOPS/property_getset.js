function User(mail, pwd){
    this._mail = mail;
    this._pwd = pwd

    Object.defineProperty(this, 'mail', {
        get: function(){
            return this._mail.toUpperCase( )
        },
        set: function(value){
            this.mail=value
        }
    })
}
const berry = new User("motu@mail", "popo")
console.log(berry.mail)