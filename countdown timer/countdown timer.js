let countdownInterval;
let targetDate;
let isPaused = false;
let remainingTime = 0;

/* Start Countdown */

function startCountdown(){

    clearInterval(countdownInterval);

    const input =
    document.getElementById("eventDate").value;

    if(!input){
        alert("Please select a date!");
        return;
    }

    targetDate = new Date(input).getTime();

    updateCountdown();

    countdownInterval =
    setInterval(updateCountdown, 1000);
}

/* Update Timer */

function updateCountdown(){

    if(isPaused) return;

    const now = new Date().getTime();

    remainingTime = targetDate - now;

    if(remainingTime <= 0){

        clearInterval(countdownInterval);

        document.getElementById("status")
        .innerText = "🎉 Event Live!";

        setValues(0,0,0,0);

        return;
    }

    const days =
    Math.floor(remainingTime / (1000 * 60 * 60 * 24));

    const hours =
    Math.floor((remainingTime %
    (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60));

    const minutes =
    Math.floor((remainingTime %
    (1000 * 60 * 60)) /
    (1000 * 60));

    const seconds =
    Math.floor((remainingTime %
    (1000 * 60)) / 1000);

    setValues(days, hours, minutes, seconds);
}

/* Update UI */

function setValues(d,h,m,s){

    document.getElementById("days").innerText = d;
    document.getElementById("hours").innerText = h;
    document.getElementById("minutes").innerText = m;
    document.getElementById("seconds").innerText = s;
}

/* Pause / Resume */

function togglePause(){

    isPaused = !isPaused;
}

/* Reset */

function resetTimer(){

    clearInterval(countdownInterval);

    setValues(0,0,0,0);

    document.getElementById("status").innerText = "";

    document.getElementById("eventDate").value = "";
}