import { endGame } from '../systems/endGame.js'
import { domElement } from '../domElements.js'

// =======================
// TESTS TEMPORAIRES
// =======================

   document.addEventListener("keydown", function (event) {
        if (event.key === "s") {
            addScore(100);
            console.log("Score +100");
        }
    
        if (event.key === "v") {
            loseLife();
            console.log("Vie -1");
        }
        if (event.key === "l") {
            winLife();
            console.log("Vie +1");
        }
    
    });

// SCOREBOARD
let score = 0;
let lives = 3;
let time = 0;
let bombs = 1;
let timerIntervalId = null;

let displays = null;
let hitBlinkTimeoutId = null;

 function getDisplays() {
    return {
        score: document.getElementById("score"),
        lives: document.getElementById("lives"),
        bombs: document.getElementById("bombs"),
        timer: document.getElementById("timer")
    };
}

 function hasAllDisplays(displayMap) {
    return Object.values(displayMap).every(Boolean);
}

// Fonction générique pour mettre à jour un élément
 function updateDisplay(key, value) {
    if (!displays || !displays[key]) return;
    displays[key].textContent = value;
}

function blinkPlayerOnHit() {
    const player = domElement.player
    if (!player) return

    player.classList.remove("player-hit")
    void player.offsetWidth
    player.classList.add("player-hit")

    if (hitBlinkTimeoutId !== null) {
        clearTimeout(hitBlinkTimeoutId)
    }

    hitBlinkTimeoutId = setTimeout(() => {
        player.classList.remove("player-hit")
        hitBlinkTimeoutId = null
    }, 1200)
}

// Ajouter des points
export function addScore(points) {
    score += points;
    updateDisplay("score", score);
}

// Perdre une vie
export function loseLife() {
    if (lives > 0) {
        lives--;
        updateDisplay("lives", lives);
        blinkPlayerOnHit()
    }
    if (lives === 0) {
        updateDisplay("lives", 0)
        endGame("Game Over")
    }else {
        console.log("Vie négatif")
        return
    }

}

function winLife() {
    lives++;
    updateDisplay("lives", lives);
}

// Transformer les secondes en format 00:00
function formatTime(seconds) {
    const totalSeconds = Math.floor(seconds);
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    return String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");
}

// Mettre à jour tout l'affichage
 function updateScoreboard() {
    // udpdate récupère l'élément du dom qui as l'id "score"
    updateDisplay("score", score);
    updateDisplay("lives", lives);
    updateDisplay("bombs", bombs);
    updateDisplay("timer", formatTime(time));
}

/*
Timer
*/

let timerRunning = false;

function startTimer() {
    timerRunning = true;
}

export function updateTimer(deltaTime) {
    if (!timerRunning) return;
    time += deltaTime;
    updateScoreboard();
}


 function initScoreboard() {
    // on récupère tout les élément lieé a la score bar dans l'html
    displays = getDisplays();
    
    // on vérifie que tout a été bien récupérer
    if (!hasAllDisplays(displays)) {
        console.error("Scoreboard introuvable dans le DOM.");
        return;
    }
    
    updateScoreboard();
    startTimer();
}

/*

Init

*/

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScoreboard);
} else {
    initScoreboard();
}
