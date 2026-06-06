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
