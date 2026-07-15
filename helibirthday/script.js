// =======================
// Birthday Countdown
// =======================

// تولد (29 مهر)
// ماه در جاوااسکریپت از 0 شروع می‌شود، پس مهر = 9
const birthMonth = 9;
const birthDay = 21;

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown(){

    const now = new Date();

    let target = new Date(
        now.getFullYear(),
        birthMonth,
        birthDay,
        0,0,0
    );

    if(now > target){
        target.setFullYear(now.getFullYear()+1);
    }

    const diff = target - now;

    const days = Math.floor(diff/86400000);
    const hours = Math.floor(diff/3600000)%24;
    const minutes = Math.floor(diff/60000)%60;
    const seconds = Math.floor(diff/1000)%60;

    daysEl.innerHTML = days;
    hoursEl.innerHTML = String(hours).padStart(2,"0");
    minutesEl.innerHTML = String(minutes).padStart(2,"0");
    secondsEl.innerHTML = String(seconds).padStart(2,"0");

    // Progress
    const percent = Math.min(100,Math.round((365-days)/365*100));

    document.getElementById("progress").style.width =
    percent+"%";

    document.getElementById("percent").innerHTML =
    percent+"% تا تولد";
}

setInterval(updateCountdown,1000);

updateCountdown();


// =======================
// Quotes
// =======================

const quotes=[

"Every day gets closer 💖",

"You are amazing ✨",

"Smile today 🌸",

"Dream Big 💕",

"Best wishes Helia 🎀"

];

setInterval(()=>{

const q=quotes[Math.floor(Math.random()*quotes.length)];

document.getElementById("quote").innerHTML=q;

},4000);


// =======================
// Cursor Glow
// =======================

const cursor=document.getElementById("cursor");

document.onmousemove=e=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

};


// =======================
// Floating Hearts
// =======================

const hearts=document.getElementById("hearts");

setInterval(()=>{

const h=document.createElement("div");

h.className="floatHeart";

h.innerHTML=["💖","💕","💗","❤️"][Math.floor(Math.random()*4)];

h.style.left=Math.random()*100+"%";

h.style.fontSize=18+Math.random()*20+"px";

hearts.appendChild(h);

setTimeout(()=>{

h.remove();

},10000);

},800);


// =======================
// Theme
// =======================

const themes=[

["#ffd6ea","#ecd5ff"],

["#dbeafe","#d8b4fe"],

["#ffe4e6","#fde68a"]

];

let index=0;

document.getElementById("themeBtn").onclick=()=>{

index++;

if(index>=themes.length) index=0;

document.documentElement.style.setProperty("--bg1",themes[index][0]);

document.documentElement.style.setProperty("--bg2",themes[index][1]);

};


// =======================
// Gift
// =======================

const gift=document.getElementById("gift");

document.getElementById("giftBtn").onclick=()=>{

gift.style.display="flex";

};

document.getElementById("closeGift").onclick=()=>{

gift.style.display="none";

};


// =======================
// Mini Game
// =======================

let score=localStorage.getItem("score")||0;

document.getElementById("score").innerHTML=score;

const area=document.getElementById("gameArea");

document.getElementById("startGame").onclick=()=>{

area.innerHTML="";

let timer=0;

const game=setInterval(()=>{

timer++;

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*90+"%";

heart.style.top=Math.random()*80+"%";

heart.onclick=()=>{

score++;

document.getElementById("score").innerHTML=score;

localStorage.setItem("score",score);

heart.remove();

};

area.appendChild(heart);

setTimeout(()=>{

heart.remove();

},1500);

if(timer>20){

clearInterval(game);

}

},500);

};