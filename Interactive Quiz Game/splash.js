let percent = 0;

const progress = document.getElementById("progress-bar");

const text = document.getElementById("percent");

const loading = setInterval(() => {

percent++;

progress.style.width = percent + "%";

text.innerHTML = percent + "%";

if(percent>=100){

clearInterval(loading);

setTimeout(()=>{

window.location.href="home.html";

},400);

}

},30);