setInterval(() => {

document.getElementById("cpu").innerHTML =
Math.floor(Math.random()*100)+"%";

document.getElementById("memory").innerHTML =
Math.floor(Math.random()*100)+"%";

},3000);
const status = ["Running", "Stopped"];

document.getElementById("nginx").innerHTML =
status[Math.floor(Math.random()*2)];
