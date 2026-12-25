
// ==============================
// BIRTHDAY RAYKA - MAIN JS
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const startButton = document.getElementById("startButton");

    // Opening celebration
    startButton.addEventListener("click", () => {

        // Confetti effect
        if (typeof confetti === "function") {

            confetti({
                particleCount: 120,
                spread: 100,
                origin: {
                    y: 0.6
                }
            });

            setTimeout(() => {
                confetti({
                    particleCount: 60,
                    angle: 60,
                    spread: 65,
                    origin: {
                        x: 0
                    }
                });
            }, 250);

            setTimeout(() => {
                confetti({
                    particleCount: 60,
                    angle: 120,
                    spread: 65,
                    origin: {
                        x: 1
                    }
                });
            }, 450);

        }

        // Change button text
        startButton.innerHTML = "YAY! HAPPY BIRTHDAY RAYKA! ♡";

        // Disable button temporarily
        startButton.disabled = true;

        // Restore button
        setTimeout(() => {
            startButton.innerHTML = 'LET\'S CELEBRATE! <span>→</span>';
            startButton.disabled = false;
        }, 2500);

    });

});
