// ==========================
// BUKA UNDANGAN
// ==========================

function openInvite(){

document.getElementById("cover").style.display="none"

document.getElementById("main").style.display="block"

document.getElementById("music").play()

}



// ==========================
// NAMA TAMU DARI LINK
// ==========================

const params = new URLSearchParams(window.location.search)

const guest = params.get("to")

if(guest){

document.getElementById("guest").innerText = guest

}



// ==========================
// COUNTDOWN
// ==========================

const eventDate = new Date("March 25, 2026 15:00:00").getTime()

setInterval(function(){

const now = new Date().getTime()

const distance = eventDate - now


const days = Math.floor(distance/(1000*60*60*24))
const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60))
const minutes = Math.floor((distance%(1000*60*60))/(1000*60))
const seconds = Math.floor((distance%(1000*60))/1000)


document.getElementById("timer").innerHTML =
days+" Hari "+
hours+" Jam "+
minutes+" Menit "+
seconds+" Detik"

},1000)



// ==========================
// ANIMASI SCROLL
// ==========================

window.addEventListener("scroll", function(){

const elements = document.querySelectorAll(".fade")

elements.forEach(function(el){

const position = el.getBoundingClientRect().top
const screen = window.innerHeight

if(position < screen - 100){

el.classList.add("show")

}

})

})