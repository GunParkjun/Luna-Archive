const modal = document.getElementById("moonModal");

const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalDate = document.getElementById("modalDate");
const modalTime = document.getElementById("modalTime");
const modalLocation = document.getElementById("modalLocation");
const modalPhase = document.getElementById("modalPhase");
const modalStory = document.getElementById("modalStory");
const modalQuote = document.getElementById("modalQuote");

function openStory(title,image,date,time,location,phase,story,quote){

modal.style.display="flex";

modalTitle.innerHTML=title;
modalImage.src=image;
modalDate.innerHTML=date;
modalTime.innerHTML=time;
modalLocation.innerHTML=location;
modalPhase.innerHTML=phase;
modalStory.innerHTML=story;
modalQuote.innerHTML=quote;

}

function closeStory(){

modal.style.display="none";

}
// ================= CURSOR =================

const glow=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

// ================= TOP BUTTON =================

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};