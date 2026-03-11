const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+";
const lowercase = "abcdefghijklmnopqrstuvwxyz";

const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

lengthSlider.addEventListener("input",()=>{
lengthValue.textContent = lengthSlider.value;
});

function generatePassword(){

let characters = lowercase;

if(document.getElementById("uppercase").checked){
characters += uppercase;
}

if(document.getElementById("numbers").checked){
characters += numbers;
}

if(document.getElementById("symbols").checked){
characters += symbols;
}

let length = lengthSlider.value;

let password = "";

for(let i=0;i<length;i++){
password += characters.charAt(Math.floor(Math.random()*characters.length));
}

document.getElementById("password").value = password;

checkStrength(password);

}

function copyPassword(){

let password = document.getElementById("password");

password.select();

navigator.clipboard.writeText(password.value);

alert("Password Copied!");
}

function checkStrength(password){

let strengthText = document.getElementById("strength");

if(password.length < 8){
strengthText.textContent = "Weak 🔴";
strengthText.style.color = "red";
}
else if(password.length < 15){
strengthText.textContent = "Medium 🟡";
strengthText.style.color = "orange";
}
else{
strengthText.textContent = "Strong 🟢";
strengthText.style.color = "green";
}

}