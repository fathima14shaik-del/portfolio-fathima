/* =====================================
        HAMBURGER MENU
===================================== */


const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");



hamburger.addEventListener("click",()=>{


    navLinks.classList.toggle("active");


    hamburger.classList.toggle("open");


});



/* =====================================
    CLOSE MOBILE MENU
===================================== */


document.querySelectorAll(".nav-links a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        navLinks.classList.remove("active");


        hamburger.classList.remove("open");


    });


});




/* =====================================
        TYPING EFFECT
===================================== */


const typingText = document.querySelector(".home-content h2 span");


const words = [

"Frontend Developer",

"SAP MM Analyst",

];



let wordIndex = 0;

let charIndex = 0;

let deleting = false;



function typeEffect(){


let currentWord = words[wordIndex];



if(!deleting){


typingText.textContent =
currentWord.substring(0,charIndex++);



if(charIndex > currentWord.length){


deleting=true;


setTimeout(typeEffect,1000);


return;


}



}

else{


typingText.textContent =
currentWord.substring(0,charIndex--);



if(charIndex===0){


deleting=false;


wordIndex++;


if(wordIndex>=words.length){

wordIndex=0;

}


}


}



setTimeout(typeEffect,100);



}



typeEffect();









/* =====================================
        SCROLL REVEAL
===================================== */


const sections=document.querySelectorAll("section");



const reveal=()=>{


sections.forEach(section=>{


const position=
section.getBoundingClientRect().top;



if(position < window.innerHeight - 100){


section.classList.add("show");


}



});


};



window.addEventListener("scroll",reveal);


reveal();









/* =====================================
        ACTIVE NAVBAR
===================================== */


const allSections =
document.querySelectorAll("section");


const navItems =
document.querySelectorAll(".nav-links a");




window.addEventListener("scroll",()=>{


let current="";



allSections.forEach(section=>{


const sectionTop=section.offsetTop-150;


if(scrollY >= sectionTop){

current=section.getAttribute("id");

}



});




navItems.forEach(link=>{


link.style.color="white";



if(link.getAttribute("href") === "#"+current){


link.style.color="#00dbde";


}



});


});

/* =====================================
        RESUME BUTTON
===================================== */


const resumeBtn =
document.querySelectorAll("a[download]");



resumeBtn.forEach(btn=>{


btn.addEventListener("click",()=>{


let oldText=btn.innerHTML;


btn.innerHTML="Downloading...";


setTimeout(()=>{


btn.innerHTML=oldText;


},2000);



});


});


/* =====================================
        PROJECT BUTTON EFFECT
===================================== */


const projectLinks =
document.querySelectorAll(".project-content a");



projectLinks.forEach(button=>{


button.addEventListener("click",()=>{


button.innerHTML="Opening...";


});


});