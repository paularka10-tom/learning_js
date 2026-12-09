const user={
    username: "tutesh",
    loginCount: 4,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got details from database")
        //console.log(`Username: ${this.username}`);
        console.log(this)
    }
}
//console.log(user.username)
//console.log(user.getUserDetails())


const promise1 = new Promise((resolve, reject) => {})
const date = new Date()

function User(username,logInCount, isLoggedIn){
    this.username = username
    this.logInCount = logInCount
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`)
    }
    //return this
}
const userOne =   new User("tute",122,true)

const userTwo =  new User("bate",111,false)
console.log(userOne.constructor)
console.log(userTwo)