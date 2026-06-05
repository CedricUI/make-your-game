// SCORBOARD
let score = 0;
let lives = 3;
let time = 0;
let bombs = 1;

<<<<<<< HEAD
<<<<<<< HEAD
// On recupere les elements HTML
=======
// On récupère les éléments HTML
>>>>>>> 9dace2c (feat reabse html/Move)
=======
// On recupere les elements HTML
>>>>>>> f6206ea (feat reabse html/Move)
const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");
const bombsDisplay = document.getElementById("bombs");
const timerDisplay = document.getElementById("timer");

// Fonction pour afficher le score
function updateScore() {
    scoreDisplay.textContent = score;
}

// Fonction pour afficher les vies
function updateLives() {
    livesDisplay.textContent = lives;
}

// Fonction pour ajouter des points
function addScore(points) {
    score = score + points;
    updateScore();
}

// Fonction pour perdre une vie
function loseLife() {
    if (lives > 0) {
        lives = lives - 1;
        updateLives();
    }
}

// Fonction pour transformer les secondes en format 00:00
function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds % 60;

    if (minutes < 10) {
        minutes = "0" + minutes;
    }

    if (remainingSeconds < 10) {
        remainingSeconds = "0" + remainingSeconds;
    }

    return minutes + ":" + remainingSeconds;
}

// Fonction pour afficher le timer
function updateTimer() {
    timerDisplay.textContent = formatTime(time);
<<<<<<< HEAD
<<<<<<< HEAD
    bombsDisplay.textContent = bombs;
=======
>>>>>>> 9dace2c (feat reabse html/Move)
=======
    bombsDisplay.textContent = bombs;
>>>>>>> f6206ea (feat reabse html/Move)
}

// Le timer augmente toutes les secondes
setInterval(function () {
    time = time + 1;
    updateTimer();
}, 1000);

<<<<<<< HEAD
<<<<<<< HEAD
// Affichage de depart
=======
// Affichage de départ
>>>>>>> 9dace2c (feat reabse html/Move)
=======
// Affichage de depart
>>>>>>> f6206ea (feat reabse html/Move)
updateScore();
updateLives();
updateTimer();
