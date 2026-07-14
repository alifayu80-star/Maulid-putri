/* ==========================
   WEDDING BUGIS MAKASSAR
   SCRIPT.JS
========================== */

// Loading Screen
window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loading").style.display = "none";

    },1500);

});


// ==========================
// Nama Tamu dari URL
// contoh:
// index.html?to=Bapak Andi
// ==========================

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if(guest){

    document.getElementById("guestName").innerHTML = guest;

}


// ==========================
// Musik
// ==========================

const music = document.getElementById("music");

const openBtn = document.getElementById("openInvitation");

openBtn.addEventListener("click",()=>{

    music.play();

    document.getElementById("hero").scrollIntoView({

        behavior:"smooth"

    });

});


// ==========================
// Countdown
// ==========================

const targetDate = new Date("August 22, 2026 10:00:00").getTime();

setInterval(()=>{

const now = new Date().getTime();

const distance = targetDate - now;

const days = Math.floor(distance/(1000*60*60*24));

const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

const minutes = Math.floor((distance%(1000*60*60))/(1000*60));

const seconds = Math.floor((distance%(1000*60))/1000);

document.getElementById("days").innerHTML=days;

document.getElementById("hours").innerHTML=hours;

document.getElementById("minutes").innerHTML=minutes;

document.getElementById("seconds").innerHTML=seconds;

},1000);


// ==========================
// Scroll Animation
// ==========================

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".section").forEach(sec=>{

sec.classList.add("fadeUp");

observer.observe(sec);

});


// ==========================
// Salin Nomor DANA
// ==========================

const giftButton=document.querySelector(".gift button");

giftButton.addEventListener("click",()=>{

navigator.clipboard.writeText("085342508409");

giftButton.innerHTML="✓ Nomor Disalin";

setTimeout(()=>{

giftButton.innerHTML="Salin Nomor";

},2000);

});


// ==========================
// Bunga Jatuh
// ==========================

function createFlower(){

const flower=document.createElement("div");

flower.className="flower";

flower.innerHTML="🌸";

flower.style.left=Math.random()*100+"vw";

flower.style.animationDuration=(5+Math.random()*6)+"s";

flower.style.opacity=Math.random();

flower.style.fontSize=(15+Math.random()*20)+"px";

document.body.appendChild(flower);

setTimeout(()=>{

flower.remove();

},12000);

}

setInterval(createFlower,400);


// ==========================
// Partikel Emas
// ==========================

function createParticle(){

const particle=document.createElement("div");

particle.className="goldParticle";

particle.style.left=Math.random()*100+"vw";

particle.style.animationDuration=(10+Math.random()*10)+"s";

document.body.appendChild(particle);

setTimeout(()=>{

particle.remove();

},20000);

}

setInterval(createParticle,350);


// ==========================
// Efek Kilau Hero
// ==========================

const hero=document.querySelector(".heroImage");

setInterval(()=>{

hero.style.transform="scale(1.03)";

setTimeout(()=>{

hero.style.transform="scale(1)";

},900);

},3500);


// ==========================
// Efek Judul Berkedip
// ==========================

setInterval(()=>{

document.querySelectorAll(".heroText h1").forEach(el=>{

el.style.textShadow="0 0 20px gold";

});

setTimeout(()=>{

document.querySelectorAll(".heroText h1").forEach(el=>{

el.style.textShadow="none";

});

},800);

},3000);
/* ==========================
FLOATING MUSIC
========================== */

const musicBtn=document.getElementById("musicButton");

musicBtn.onclick=function(){

if(music.paused){

music.play();

musicBtn.innerHTML="🎵";

}else{

music.pause();

musicBtn.innerHTML="▶";

}

}

/* ==========================
BACK TO TOP
========================== */

const topBtn=document.getElementById("toTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("showTop");

}else{

topBtn.classList.remove("showTop");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}