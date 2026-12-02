const startBtn = document.getElementById("startBtn");
const content = document.getElementById("content");
const typing = document.getElementById("typing");
const music = document.getElementById("music");

const password = "0704"; // غيرها لأي كلمة تحبها

const message =
"We may not have known each other for a long time, but every conversation with you has become one of my favorite parts of the day. This little website is just a small reminder that you're truly special ❤️";

startBtn.addEventListener("click", () => {

    const userPassword = prompt("Enter the secret word ❤️");

    if (userPassword !== password) {
        alert("Wrong password 💔");
        return;
    }

    content.style.display = "block";

    if (music) {
        music.play();
    }

    let i = 0;
    typing.innerHTML = "";

    const interval = setInterval(() => {

        typing.innerHTML += message.charAt(i);

        i++;

        if (i >= message.length) {
            clearInterval(interval);
        }

    }, 40);

});


function createStars(){

    const stars = document.getElementById("stars");

    for(let i=0;i<100;i++){

        const star = document.createElement("div");

        star.classList.add("star");

        const size = Math.random()*4;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random()*100 + "%";
        star.style.top = Math.random()*100 + "%";

        stars.appendChild(star);

    }
}

function createHeartRain(){

    setInterval(()=>{

        const heart = document.createElement("div");

        heart.classList.add("heart-rain");

        heart.innerHTML = "❤️";

        heart.style.left = Math.random()*100 + "vw";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },5000);

    },300);

}
