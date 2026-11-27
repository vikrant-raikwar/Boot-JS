let name = {
    firstName: 'Vikrant',
    lastName:'Raikwar',
}
let name2 = {
    firstName: 'Sachin',
    lastName:'Tendulkar',
}
let printFullName = function(hometown){
    console.log(this.firstName + " " + this.lastName + " " + hometown);
}

printFullName.call(name, "Dehuroad")
printFullName.call(name2, "Mumbai") //call() method

printFullName.apply(name,["Dehuroad"]) // apply() method we pass arrs as array list [..,..,..]

let bind = printFullName.bind(name,"Mumbai") // bin()  creates a new function with 'this' instance and arguments without calling the original fn
console.log(bind); // logs fn
bind()