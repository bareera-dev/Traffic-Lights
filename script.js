let redLight = document.getElementById("red");
let yellowLight = document.getElementById("yellow");
let greenLight = document.getElementById("green");
let statusText = document.getElementById("status");

function startTrafficLight() {

    redLight.style.backgroundColor = "red";
    yellowLight.style.backgroundColor = "gray";
    greenLight.style.backgroundColor = "gray";
    statusText.innerText = "STOP";
    statusText.style.color = "red";

    setTimeout(function() {
        redLight.style.backgroundColor = "gray";
        yellowLight.style.backgroundColor = "yellow";
        greenLight.style.backgroundColor = "gray";
        statusText.innerText = "READY";
        statusText.style.color = "orange";
    }, 3000);

    setTimeout(function() {
        redLight.style.backgroundColor = "gray";
        yellowLight.style.backgroundColor = "gray";
        greenLight.style.backgroundColor = "green";
        statusText.innerText = "GO";
        statusText.style.color = "green";
    }, 5000);
}


startTrafficLight();

setInterval(startTrafficLight, 8000);
