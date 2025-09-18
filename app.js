
var genBtn = document.getElementById("genBtn");
var paswordShower = document.getElementById("password-shower");
var chars = [

["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],
["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"],
["!","@","#","$","%","^","&","*","(",")","-","_","=","+","[","]","{","}",";",":","'","\"",",",".","<",">","/","?","\\","|","`","~"]

]

const genFunc = () => {
    var lengthInput = +document.getElementById("password-lenght-input").value;
    var char = ""
    var password = ""
     for(var i=0;i<lengthInput;i++){
  // char array k andar array selection ka idx 
    var randIdxOfSubArr = Math.floor(Math.random()*3)  
    var selectedArr = chars[randIdxOfSubArr]
    // ek specific charcter ka idx 
    var charIdx = Math.floor(Math.random() * selectedArr.length)
    char = selectedArr[charIdx]
        password += char
    
     }
     paswordShower.value = password    
    
} 
genBtn.addEventListener("click",()=>{
genFunc()
})



