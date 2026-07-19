// ===============================
// Romantic Cinema Website Script
// ===============================

// ---------- Typing Effect ----------

const typingElement = document.getElementById("typing");

const text =
"به دنیای عاشقانه سوگلِ همیشگیِ محمد خوش آمدی ✨";

let index = 0;

function typingEffect() {
    if (!typingElement) return;

    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;

        setTimeout(typingEffect, 70);
    }
}

window.addEventListener("load", typingEffect);

// ---------- Letter ----------
const letterButton = document.getElementById("openLetter");
const letter = document.getElementById("letter");

if (letterButton && letter) {

    letterButton.addEventListener("click", () => {

        letter.hidden = false;

        letter.animate([
            {
                opacity: 0,
                transform: "translateY(40px)"
            },
            {
                opacity: 1,
                transform: "translateY(0)"
            }

        ], {

            duration: 700,
            fill: "forwards",
            easing: "ease"

        });

    });

}

// ---------- Shooting Star ----------

function createMeteor(){

    const meteor = document.createElement("div");

    meteor.className = "meteor";


    meteor.style.left =
    Math.random() * window.innerWidth + "px";


    meteor.style.top =
    Math.random() * 200 + "px";


    const size =
    Math.random() * 80 + 80;


    meteor.style.width =
    size + "px";


    document.body.appendChild(meteor);


    meteor.animate([

        {
            transform:
            "translate(0,0) rotate(-35deg)",

            opacity:1
        },

        {
            transform:
            "translate(-500px,300px) rotate(-35deg)",

            opacity:0
        }

    ],{

        duration:
        Math.random()*1000+1000,

        easing:"linear"

    });


    setTimeout(()=>{

        meteor.remove();

    },2000);

}

setInterval(createMeteor, 5000);

// ---------- Smooth Scroll ----------

document.querySelectorAll("a[href^='#']").forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ---------- Music ----------

const music = document.getElementById("bgMusic");

if (music) {

    music.volume = 0.4;

}
const enterBtn = document.getElementById("enterBtn");


if (enterBtn) {

    enterBtn.addEventListener("click", () => {


        const intro = document.querySelector(".intro");


        if (intro) {

            intro.style.transition = "opacity 1.5s";
            intro.style.opacity = "0";


            setTimeout(() => {


                intro.style.display = "none";


                const story = document.querySelector(".main-story");


                if(story){

    story.style.opacity = "1";

    story.scrollIntoView({
        behavior: "smooth"
    });

}

            }, 1500);


        }


    });

}
// ---------- Envelope Opening ----------

// ---------- Envelope + Letter ----------
const bgMusic = document.getElementById("bgMusic");
const letterBtn = document.getElementById("letterBtn");
const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");


const message =
`بزرگ ترین خانوم کوچولویه دنیا,آشنایی با تو و داشتن تو از همون لحظه که گفتم سوگل تونی  و آشنایی و دیدنت تو کافه رمزی از کله ی صبح تا دیدنت ک میدویی  و پشت دیوارا محو میشی
تا این لحظه که با وجودت شب رو صبح میکنم و ب امید حرف زدن با تو بیدار میشم,درست ترین تصمیم زندگیم بوده و هست
خوشحالم که صاحب شعر ورق زندگی من شدی شیشه ی عمر من
این نامه ام بر خلاف همیشه ک یادم میرفت بیارم
نامه ی من به تو
هم این متن هم تمام این صفحه
عاشقتم گلیم`;


let letterIndex = 0;


function typeLetter(){
    

    if(letterText && letterIndex < message.length){

        letterText.textContent += message.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeLetter,40);
        

    }

if(letterIndex >= message.length){

    console.log("نامه کامل شد");

}
}


if(letterBtn && envelope){

    letterBtn.addEventListener("click",()=>{


        envelope.classList.toggle("open");


        if(envelope.classList.contains("open")){


            if(bgMusic){

                bgMusic.volume = 0.35;

                bgMusic.play();

            }


            letterText.textContent = "";

            letterIndex = 0;


            setTimeout(()=>{

                typeLetter();

            },800);


        }
        else{


            if(bgMusic){

                bgMusic.pause();

                bgMusic.currentTime = 0;

            }


        }


    });

}
// ---------- Gallery Reveal ----------

const cards =
document.querySelectorAll(".memory-card");


const observer =
new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }


    });


});


cards.forEach(card=>{

    observer.observe(card);

});
// =====================
// Gallery Lightbox
// =====================


// =====================
// Gallery Lightbox
// =====================

const galleryImages =
document.querySelectorAll(".memory-card img");


const lightbox =
document.getElementById("lightbox");


const lightboxImg =
document.getElementById("lightbox-img");


const closeLightbox =
document.querySelector(".close-lightbox");



if(lightbox && lightboxImg && closeLightbox){


    galleryImages.forEach(img=>{


        img.addEventListener("click",()=>{


            lightboxImg.src = img.src;


            lightbox.classList.add("active");


        });


    });



    closeLightbox.addEventListener("click",()=>{


        lightbox.classList.remove("active");


    });



    lightbox.addEventListener("click",(e)=>{


        if(e.target === lightbox){

            lightbox.classList.remove("active");

        }


    });


}
// =====================
// Final Scene Reveal
// =====================


const finalScene =
document.querySelector(".final-scene");


const finalObserver =
new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            finalScene.classList.add("show");

        }


    });


});


if(finalScene){

    finalObserver.observe(finalScene);

}