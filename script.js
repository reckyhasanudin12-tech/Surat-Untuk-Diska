const opening = document.getElementById("opening");
const startButton = document.getElementById("startButton");
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicToggle");

startButton.addEventListener("click", () => {

    music.play();

    musicButton.classList.add("playing");

    opening.style.opacity = "0";

    setTimeout(() => {

        opening.style.display = "none";

    },1000);

});

musicButton.addEventListener("click",()=>{

    if(music.paused){

        music.play();

        musicButton.classList.add("playing");

    }else{

        music.pause();

        musicButton.classList.remove("playing");

    }

});

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(".article p").forEach((el)=>{

    observer.observe(el);

});
