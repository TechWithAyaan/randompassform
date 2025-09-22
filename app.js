var abc = "abcdefghijklmnopqrstwxyz"
var capitalAbc = abc.toUpperCase()
var numbers = "0123456789"
var special = "!@#$%^&*()_=+"


function genratePassword(){
var ab = ""
for (var i = 0; i <4; i++){
var randomA = Math.floor(Math.random() * abc.length)
ab = ab + abc[randomA]
}
for (var i =0; i <4;i++){
    var randomS = Math.floor(Math.random() * special.length)
    ab = ab + special[randomS]    
}
for (var i =0; i <4;i++){
    var randomN = Math.floor(Math.random() * capitalAbc.length)
    ab = ab + capitalAbc[randomN]    
}
for (var i =0; i <4;i++){
    var randomN = Math.floor(Math.random() * numbers.length)
    ab = ab + numbers[randomN]    
}
document.getElementById("pass").value = ab;

}
function c (){
    var userEmail = document.getElementById("email").value
    var userPass = document.getElementById("pass").value
    if(userEmail && userPass){
        alert("Create Account Sucessfully")
    }else{
        alert("First Enter Email Or Password")
    }
}

