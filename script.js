setInterval(() => {

document.getElementById("cpu").innerHTML =
Math.floor(Math.random()*100)+"%";

document.getElementById("memory").innerHTML =
Math.floor(Math.random()*100)+"%";

},3000);
