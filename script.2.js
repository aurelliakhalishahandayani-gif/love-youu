let password = "";

const correctPassword = "071096";

const dots = document.querySelectorAll(".dot");

function updateDots(){

dots.forEach((dot,index)=>{

dot.classList.toggle(
"fill",
index < password.length
);

});

}

function addNumber(num){

if(password.length >= 6) return;

password += num;

updateDots();

if(password.length === 6){

if(password === correctPassword){

document
.getElementById("passwordScreen")
.classList.remove("active");

document
.getElementById("questionScreen")
.classList.add("active");

}else{

alert("Password salah 😝");

password = "";

updateDots();

}

}

}

function clearPassword(){

password = password.slice(0,-1);

updateDots();

}

function clearAll(){

password = "";

updateDots();

}

const noBtn =
document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

const x =
Math.random()*250-125;

const y =
Math.random()*250-125;

noBtn.style.transform=
`translate(${x}px,${y}px)`;

});

document
.getElementById("yesBtn")
.addEventListener("click",()=>{

document
.getElementById("questionScreen")
.classList.remove("active");

document
.getElementById("messageScreen")
.classList.add("active");

});

const messages = [

{
emoji:"🫂",
text:"Kalau ngeliat lagi ke belakang ternyata udah sejauh ini ya bentar lagi kita setahun yiipiieeee!!! banyak salah paham, debat, marah, kesel tapi tetap bertahan. Semoga kita punya banyak cara untuk selalu bareng ya abangg ❤️"
},

{
emoji:"😘",
text:"I feel so lucky having you in my life ❤️"
},

{
emoji:"💕",
text:"I will always be here for supporting and loving you!! ❤️"
},

{
emoji:"😭",
text:"Pesannya selesai sayang... but I will still love you tomorrow ❤️"
}

];

let current = 0;

const emoji =
document.getElementById("emoji");

const messageText =
document.getElementById("messageText");

document
.getElementById("nextBtn")
.addEventListener("click",()=>{

current++;

if(current < messages.length){

emoji.textContent =
messages[current].emoji;

messageText.textContent =
messages[current].text;

}else{

alert("I Love You ❤️");

}

});