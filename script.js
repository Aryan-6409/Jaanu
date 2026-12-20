/* =========================
   BIRTHDAY WEBSITE SCRIPT
========================= */


/* =========================
   DAYS COUNTER
========================= */

/*
   CHANGE THIS DATE
   to the actual date when
   your friendship started.
*/

const friendshipStart = new Date("2019-04-04");

const daysCounter = document.getElementById("daysCounter");

if (daysCounter) {

    const today = new Date();

    const difference =
        today.getTime() - friendshipStart.getTime();

    const days =
        Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

    daysCounter.textContent =
        days > 0 ? days : 0;
}


/* =========================
   OPEN LETTER
========================= */

const openLetterBtn =
    document.getElementById("openLetterBtn");

const envelope =
    document.getElementById("envelope");

const letterContent =
    document.getElementById("letterContent");


if (openLetterBtn) {

    openLetterBtn.addEventListener(
        "click",
        function () {

            if (envelope) {
                envelope.classList.add("open");
            }

            setTimeout(function () {

                if (letterContent) {

                    letterContent.classList.add("show");

                    letterContent.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }, 500);

            openLetterBtn.textContent =
                "Letter Opened ❤️";

            openLetterBtn.disabled = true;

            openLetterBtn.style.opacity = "0.7";

        }
    );

}


/* =========================
   CELEBRATION
========================= */

const celebrateBtn =
    document.getElementById("celebrateBtn");

const celebrationMessage =
    document.getElementById("celebrationMessage");


if (celebrateBtn) {

    celebrateBtn.addEventListener(
        "click",
        function () {

            /* Show birthday message */

            if (celebrationMessage) {

                celebrationMessage.classList.add("show");

                celebrationMessage.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }


            /* Create confetti */

            for (let i = 0; i < 120; i++) {

                const confetti =
                    document.createElement("div");

                confetti.classList.add("confetti");


                /* Random position */

                confetti.style.left =
                    Math.random() * 100 + "vw";


                /* Random size */

                const size =
                    Math.random() * 8 + 6;

                confetti.style.width =
                    size + "px";

                confetti.style.height =
                    size * 1.5 + "px";


                /* Random animation speed */

                confetti.style.animationDuration =
                    Math.random() * 2 + 2.5 + "s";


                /* Random delay */

                confetti.style.animationDelay =
                    Math.random() * 0.8 + "s";


                /* Random rotation */

                confetti.style.transform =
                    `rotate(${Math.random() * 360}deg)`;


                document.body.appendChild(confetti);


                /* Remove after animation */

                setTimeout(function () {

                    confetti.remove();

                }, 5000);

            }


            /* Change button */

            celebrateBtn.textContent =
                "Birthday Magic! ✨❤️";

        }
    );

}