function SetUsername(username){
    // complex DB CALLS
    this.username = username;
}
function creatUser(username,email,password){
    SetUsername.call(this, username) //calling the func with .call

    this.email = email
    this.password = password
}
const chai = new creatUser("paul", "klk@mail.com", "1012")

console.log(chai);