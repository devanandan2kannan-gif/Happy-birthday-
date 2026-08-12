/* =====================================
   CHACKY PROJECT
   COMPLETE ORIGINAL FLOW
===================================== */


/* =====================================
   ELEMENTS
===================================== */

const opening =
    document.getElementById("opening");

const beginButton =
    document.getElementById("beginButton");

const birthdayScene =
    document.getElementById("birthdayScene");

const birthdayNext =
    document.getElementById("birthdayNext");

const memoryScene =
    document.getElementById("memoryScene");

const memoryStart =
    document.getElementById("memoryStart");

const photoJourney =
    document.getElementById("photoJourney");

const letterScene =
    document.getElementById("letterScene");

const letterContinue =
    document.getElementById("letterContinue");

const replyScene =
    document.getElementById("replyScene");

const replyMessage =
    document.getElementById("replyMessage");

const sendReply =
    document.getElementById("sendReply");

const replyStatus =
    document.getElementById("replyStatus");

const questionScene =
    document.getElementById("questionScene");

const yesChance =
    document.getElementById("yesChance");

const noChance =
    document.getElementById("noChance");

const questionStatus =
    document.getElementById("questionStatus");

const noLetterScene =
    document.getElementById("noLetterScene");

const noLetterContinue =
    document.getElementById("noLetterContinue");

const finalScene =
    document.getElementById("finalScene");

const finishButton =
    document.getElementById("finishButton");

const backgroundMusic =
    document.getElementById("backgroundMusic");

const slides =
    document.querySelectorAll(".memory-slide");


/* =====================================
   VARIABLES
===================================== */

let currentPhoto = 0;
let touchStartX = 0;


/* =====================================
   BEGIN
===================================== */

function startExperience() {

    console.log("BEGIN CLICKED ❤️");

    if (backgroundMusic) {

        backgroundMusic.volume = 1;

        backgroundMusic.play().catch(() => {
            console.log(
                "Music waiting for browser permission."
            );
        });

    }

    if (opening) {
        opening.classList.add("hide");
    }

    setTimeout(() => {

        if (birthdayScene) {
            birthdayScene.classList.add("show");
        }

    }, 800);
}


/* =====================================
   BEGIN BUTTON
===================================== */

if (beginButton) {

    beginButton.addEventListener(
        "click",
        startExperience
    );

}


/* =====================================
   BIRTHDAY → MEMORY
===================================== */

if (birthdayNext) {

    birthdayNext.addEventListener(
        "click",
        () => {

            birthdayScene.classList.remove("show");

            setTimeout(() => {

                memoryScene.classList.add("show");

            }, 1000);

        }
    );

}


/* =====================================
   MEMORY → PHOTOS
===================================== */

if (memoryStart) {

    memoryStart.addEventListener(
        "click",
        () => {

            memoryScene.classList.remove("show");

            setTimeout(() => {

                photoJourney.classList.add("show");

                showPhoto(0);

            }, 1000);

        }
    );

}


/* =====================================
   SHOW PHOTO
===================================== */

function showPhoto(index) {

    if (!slides.length) {
        return;
    }

    if (index < 0) {
        index = 0;
    }

    if (index >= slides.length) {
        index = slides.length - 1;
    }

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

    currentPhoto = index;
}


/* =====================================
   NEXT PHOTO
===================================== */

function nextPhoto() {

    if (currentPhoto < slides.length - 1) {

        showPhoto(currentPhoto + 1);

        return;
    }

    photoJourney.classList.remove("show");

    setTimeout(() => {

        letterScene.classList.add("show");

    }, 1200);
}


/* =====================================
   PREVIOUS PHOTO
===================================== */

function previousPhoto() {

    if (currentPhoto > 0) {
        showPhoto(currentPhoto - 1);
    }
}


/* =====================================
   PHOTO CLICK
===================================== */

if (photoJourney) {

    photoJourney.addEventListener(
        "click",
        (event) => {

            if (
                event.target.closest(".photo-frame") ||
                event.target.closest(".caption")
            ) {

                nextPhoto();

            }

        }
    );

}


/* =====================================
   KEYBOARD
===================================== */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            !photoJourney ||
            !photoJourney.classList.contains("show")
        ) {
            return;
        }

        if (event.key === "ArrowRight") {
            nextPhoto();
        }

        if (event.key === "ArrowLeft") {
            previousPhoto();
        }

    }
);


/* =====================================
   PHONE SWIPE
===================================== */

if (photoJourney) {

    photoJourney.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        {
            passive: true
        }
    );


    photoJourney.addEventListener(
        "touchend",
        (event) => {

            const touchEndX =
                event.changedTouches[0].screenX;

            const difference =
                touchStartX - touchEndX;

            if (difference > 50) {
                nextPhoto();
            }

            if (difference < -50) {
                previousPhoto();
            }

        },
        {
            passive: true
        }
    );

}


/* =====================================
   LETTER → REPLY
===================================== */

if (letterContinue) {

    letterContinue.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            letterScene.classList.remove("show");

            setTimeout(() => {

                replyScene.classList.add("show");

            }, 1000);

        }
    );

}


/* =====================================
   SEND REPLY → FORMSPREE
===================================== */

if (sendReply) {

    sendReply.addEventListener(
        "click",
        async () => {

            const message =
                replyMessage.value.trim();

            if (!message) {

                replyStatus.textContent =
                    "Write something first. ❤️";

                replyMessage.focus();

                return;
            }

            sendReply.disabled = true;
            sendReply.textContent = "SENDING...";

            try {

                const response =
                    await fetch(
                        "https://formspree.io/f/mqpzpnrq",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json",

                                "Accept":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                message: message
                            })
                        }
                    );

                if (!response.ok) {
                    throw new Error("Message failed");
                }

                replyStatus.textContent =
                    "Thank you for telling me. ❤️";

                sendReply.textContent =
                    "SENT ❤️";

                replyMessage.disabled = true;

                setTimeout(() => {

                    replyScene.classList.remove("show");

                    setTimeout(() => {

                        questionScene.classList.add("show");

                    }, 1000);

                }, 1800);

            } catch (error) {

                console.error(error);

                sendReply.disabled = false;

                sendReply.textContent =
                    "SEND ❤️";

                replyStatus.textContent =
                    "Something went wrong. Please try again.";

            }

        }
    );

}


/* =====================================
   YES → FINAL
===================================== */

if (yesChance) {

    yesChance.addEventListener(
        "click",
        () => {

            yesChance.disabled = true;
            noChance.disabled = true;

            questionStatus.textContent =
                "Maybe this is where our story begins again. ❤️";

            setTimeout(() => {

                questionScene.classList.remove("show");

                setTimeout(() => {

                    finalScene.classList.add("show");

                }, 1200);

            }, 2200);

        }
    );

}


/* =====================================
   NO → LITTLE LETTER
===================================== */

if (noChance) {

    noChance.addEventListener(
        "click",
        () => {

            noChance.disabled = true;
            yesChance.disabled = true;

            questionStatus.textContent =
                "I understand. ❤️";

            setTimeout(() => {

                questionScene.classList.remove("show");

                setTimeout(() => {

                    noLetterScene.classList.add("show");

                }, 1200);

            }, 1800);

        }
    );

}


/* =====================================
   NO LETTER → FINAL
===================================== */

if (noLetterContinue) {

    noLetterContinue.addEventListener(
        "click",
        () => {

            noLetterScene.classList.remove("show");

            setTimeout(() => {

                finalScene.classList.add("show");

            }, 1200);

        }
    );

}


/* =====================================
   FINISH
===================================== */

if (finishButton) {

    finishButton.addEventListener(
        "click",
        () => {

            finishButton.disabled = true;

            finishButton.textContent = "❤️";

            finalScene.classList.add("finished");

        }
    );

}


/* =====================================
   LOADED
===================================== */

console.log(
    "❤️ Chacky Project — OG cinematic version loaded successfully."
);