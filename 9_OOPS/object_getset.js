const User = {
    _mail: 'hihi@mail.com',
    _pwd: "ppp",

    get mail(){
        return this._mail.toUpperCase()
    },
    set mail(value){
        this._mail = value;
    },
}