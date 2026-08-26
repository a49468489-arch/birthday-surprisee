// =====================================
// GET ELEMENTS
// =====================================

const pinScreen = document.querySelector(".pin-screen");
const introScreen = document.getElementById("introScreen");
const questionsScreen = document.getElementById("questionsScreen");

const nextButton = document.getElementById("nextButton");


// =====================================
// OPENING SCREEN
// =====================================

const openingScreen =
    document.getElementById("openingScreen");

const openSurprise =
    document.getElementById("openSurprise");

openSurprise.addEventListener("click", function () {

    openingScreen.style.display = "none";

    pinScreen.style.display = "flex";

});


// =====================================
// PIN
// =====================================

const correctPIN = "2608";

let enteredPIN = "";

const numberButtons =
    document.querySelectorAll(".number");

const deleteButton =
    document.getElementById("deleteBtn");

const enterButton =
    document.getElementById("enterBtn");

const pinDots =
    document.querySelectorAll(".pin-dots span");

const message =
    document.getElementById("message");


// Number buttons

numberButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (enteredPIN.length < 4) {

            enteredPIN += button.textContent;

            updateDots();

        }

    });

});


// Update PIN dots

function updateDots() {

    pinDots.forEach(function (dot, index) {

        if (index < enteredPIN.length) {

            dot.style.backgroundColor = "white";

        } else {

            dot.style.backgroundColor = "transparent";

        }

    });

}


// Delete PIN

deleteButton.addEventListener("click", function () {

    enteredPIN =
        enteredPIN.slice(0, -1);

    message.textContent = "";

    updateDots();

});


// Check PIN

enterButton.addEventListener("click", function () {

    if (enteredPIN === correctPIN) {

        pinScreen.style.display = "none";

        introScreen.style.display = "block";

    } else {

        message.textContent =
            "Wrong birthday! Try again";

        message.style.color = "#ffb3b3";

        enteredPIN = "";

        updateDots();

    }

});


// =====================================
// NEXT BUTTON
// =====================================

nextButton.addEventListener("click", function () {

    introScreen.style.display = "none";

    questionsScreen.style.display = "block";

});


// =====================================
// QUESTION 1
// =====================================

const question1 =
    document.getElementById("question1");

const messageScreen =
    document.getElementById("messageScreen");

const backToQuestions =
    document.getElementById("backToQuestions");


question1.addEventListener("click", function () {

    questionsScreen.style.display = "none";

    messageScreen.style.display = "block";

});


backToQuestions.addEventListener("click", function () {

    messageScreen.style.display = "none";

    questionsScreen.style.display = "block";

});


// =====================================
// QUESTION 2 — CATCH HEARTS
// =====================================

const question2 =
    document.getElementById("question2");

const gameScreen =
    document.getElementById("gameScreen");

const gameArea =
    document.getElementById("gameArea");

const heart =
    document.getElementById("heart");

const scoreText =
    document.getElementById("score");

const rewardScreen =
    document.getElementById("rewardScreen");

const rewardCircle =
    document.getElementById("rewardCircle");

const giftArea =
    document.getElementById("giftArea");

const giftBox =
    document.getElementById("giftBox");

const birthdayReward =
    document.getElementById("birthdayReward");

const backFromGame =
    document.getElementById("backFromGame");

let score = 0;


// Open game

question2.addEventListener("click", function () {

    questionsScreen.style.display = "none";

    gameScreen.style.display = "block";

    gameArea.style.display = "block";

    rewardScreen.style.display = "none";

    rewardCircle.style.display = "flex";

    giftArea.style.display = "none";

    birthdayReward.style.display = "none";

    heart.style.display = "block";

    score = 0;

    scoreText.textContent = "0";

    moveHeart();

});


// Move heart

function moveHeart() {

    const maxX =
        gameArea.clientWidth - 60;

    const maxY =
        gameArea.clientHeight - 60;

    const randomX =
        Math.random() * maxX;

    const randomY =
        Math.random() * maxY;

    heart.style.left =
        randomX + "px";

    heart.style.top =
        randomY + "px";

}


// Catch heart

heart.addEventListener("click", function () {

    score++;

    scoreText.textContent =
        score;

    if (score < 5) {

        moveHeart();

    } else {

        heart.style.display = "none";

        gameArea.style.display = "none";

        rewardScreen.style.display = "block";

        createConfetti();

    }

});


// =====================================
// CONFETTI
// =====================================

function createConfetti() {

    const confettiColors = [
        "#ffb3b3",
        "#ffcccc",
        "#ffd6d6",
        "#f7b2b2",
        "#fff0f0",
        "#e88b8b"
    ];

    let confettiInterval =
        setInterval(function () {

            for (let i = 0; i < 15; i++) {

                const piece =
                    document.createElement("div");

                piece.classList.add(
                    "confetti-piece"
                );

                piece.style.left =
                    Math.random() * 100 + "vw";

                piece.style.backgroundColor =
                    confettiColors[
                        Math.floor(
                            Math.random() *
                            confettiColors.length
                        )
                    ];

                piece.style.animationDuration =
                    (2.5 + Math.random() * 2) + "s";

                document.body.appendChild(piece);

                setTimeout(function () {

                    piece.remove();

                }, 5000);

            }

        }, 300);


    setTimeout(function () {

        clearInterval(confettiInterval);

    }, 7000);

}


// =====================================
// CIRCLE → GIFT
// =====================================

rewardCircle.addEventListener("click", function () {

    rewardCircle.style.display = "none";

    giftArea.style.display = "block";

});


// =====================================
// GIFT → BIRTHDAY MESSAGE
// =====================================

giftBox.addEventListener("click", function () {

    giftArea.style.display = "none";

    birthdayReward.style.display = "block";

});


// =====================================
// BACK FROM GAME
// =====================================

backFromGame.addEventListener("click", function () {

    rewardScreen.style.display = "none";

    gameScreen.style.display = "none";

    questionsScreen.style.display = "block";

});


// =====================================
// QUESTION 3 — A LITTLE SURPRISE
// =====================================

const question3 =
    document.getElementById("question3");

const question3Screen =
    document.getElementById("question3Screen");

const closedLetter =
    document.getElementById("closedLetter");

const openLetter =
    document.getElementById("openLetter");

const openLetterContainer =
    document.getElementById("openLetterContainer");

const backFromSurprise =
    document.getElementById("backFromSurprise");


// Open Question 3

question3.addEventListener("click", function () {

    questionsScreen.style.display = "none";

    question3Screen.style.display = "block";

    closedLetter.style.display = "flex";

    openLetterContainer.style.display = "none";

});


// Open letter

openLetter.addEventListener("click", function () {

    closedLetter.style.display = "none";

    openLetterContainer.style.display = "flex";

});


// =====================================
// FINAL BIRTHDAY SCREEN
// =====================================

const finalButton =
    document.getElementById("finalButton");

const finalScreen =
    document.getElementById("finalScreen");


// One Last Surprise

finalButton.addEventListener("click", function () {

    question3Screen.style.opacity = "0";

    question3Screen.style.transition =
        "opacity 0.8s ease";

    setTimeout(function () {

        question3Screen.style.display = "none";

        finalScreen.style.display = "block";

        requestAnimationFrame(function () {

            finalScreen.classList.add("show");

        });

        createBirthdayConfetti();

    }, 800);

});


// =====================================
// FINAL CONFETTI
// =====================================

function createBirthdayConfetti() {

    for (let i = 0; i < 100; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add(
            "birthday-confetti"
        );

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(confetti);

        setTimeout(function () {

            confetti.remove();

        }, 5000);

    }

}


// =====================================
// BACK FROM QUESTION 3
// =====================================

backFromSurprise.addEventListener(
    "click",
    function () {

        question3Screen.style.display =
            "none";

        openLetterContainer.style.display =
            "none";

        closedLetter.style.display =
            "flex";

        question3Screen.style.opacity =
            "1";

        questionsScreen.style.display =
            "block";

    }
);