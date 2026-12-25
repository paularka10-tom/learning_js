let a = Object.getOwnPropertyDescriptor(Math, "PI")
console.log(a)
// console.log(Math.PI);
// Math.PI=9
// console.log(Math.PI);

const berry = {
    name: 'raspberry',
    price: 500,
    isAffordable: false,
    orderBerry: function(){
        console.log("tere aukat ki nhi h");
    }
}
console.log(Object.getOwnPropertyDescriptor(berry,"name"))
Object.defineProperty(berry, 'price',{
    //writable: false,
    enumerable: true})
console.log(Object.getOwnPropertyDescriptor(berry,"price"));                    

for (const [key, value] of Object.entries(berry)){
    
    if(typeof value!='function'){
    console.log(`${key}:${value}`)}
}