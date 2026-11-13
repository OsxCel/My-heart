document.addEventListener("DOMContentLoaded", function () {

    const welcomeScreen = document.getElementById("welcomeScreen");
    const letterScreen = document.getElementById("letterScreen");
    const finalScreen = document.getElementById("finalScreen");

    const startButton = document.getElementById("startButton");
    const heartButton = document.getElementById("heartButton");
    const nextButton = document.getElementById("nextButton");

    const heartStage = document.getElementById("heartStage");
    const heartHint = document.getElementById("heartHint");
    const heartContainer = document.getElementById("particleHeart");

    const letterCard = document.getElementById("letterCard");
    const typedMessage = document.getElementById("typedMessage");

    const burstLayer = document.getElementById("burstLayer");
    const fallingHearts = document.getElementById("fallingHearts");

    const yesButton = document.getElementById("yesButton");
    const maybeButton = document.getElementById("maybeButton");
    const answerMessage = document.getElementById("answerMessage");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const requiredElements = [
        welcomeScreen,
        letterScreen,
        finalScreen,
        startButton,
        heartButton,
        nextButton,
        heartStage,
        heartHint,
        heartContainer,
        letterCard,
        typedMessage,
        burstLayer,
        fallingHearts,
        yesButton,
        maybeButton,
        answerMessage
    ];

    if (requiredElements.some(element => !element)) {
        console.error("Bazı HTML elementleri bulunamadı!");
        return;
    }

    const message =
        "Seni tanıdıkça günümün içinde gülümsememe sebep olan küçük bir şey daha olduğunu fark ettim bunu sana söylemek istedim nasıl hissedersen hisset benim için değerlisin çok değerlisin kalbimi çalan o kız sana diyorum len, bu küçük sürpriz de sana bunu anlatabilmek için. ♡";

    const clicksNeeded = 7;

    let heartClicks = 0;
    let heartPopped = false;


    function createBurst(x, y, count = 25) {

        const symbols = ["♡", "♥", "✦", "✧", "💗"];

        for (let i = 0; i < count; i++) {

            const particle = document.createElement("span");

            particle.className = "burst-particle";

            particle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;

            particle.style.setProperty(
                "--dx",
                `${(Math.random() - 0.5) * window.innerWidth * 0.85}px`
            );

            particle.style.setProperty(
                "--dy",
                `${(Math.random() - 0.5) * window.innerHeight * 0.85}px`
            );

            particle.style.setProperty(
                "--rotation",
                `${Math.random() * 600 - 300}deg`
            );

            particle.style.setProperty(
                "--size",
                `${14 + Math.random() * 20}px`
            );

            burstLayer.appendChild(particle);

            particle.addEventListener("animationend", function () {
                particle.remove();
            }, { once: true });

            window.setTimeout(() => particle.remove(), 1800);
        }
    }


    function createParticleHeart() {

        heartContainer.innerHTML = "";

        const total = 32;

        for (let i = 0; i < total; i++) {

            const angle = (i / total) * Math.PI * 2;

            const sparkle = document.createElement("span");

            sparkle.className = "heart-sparkle";

            sparkle.textContent = i % 3 === 0 ? "✦" : "✧";

            sparkle.style.left =
                `calc(50% + ${Math.cos(angle) * 160}px)`;

            sparkle.style.top =
                `calc(50% + ${Math.sin(angle) * 125}px)`;

            sparkle.style.setProperty(
                "--size",
                `${9 + Math.random() * 12}px`
            );

            sparkle.style.setProperty(
                "--delay",
                `${Math.random() * 2.5}s`
            );

            heartContainer.appendChild(sparkle);
        }
    }


    function dropHearts(count = 65) {

        const emojis = [
            "💗",
            "💖",
            "💕",
            "💜",
            "❤️",
            "💞",
            "💘",
            "🤍",
            "💓"
        ];

        for (let i = 0; i < count; i++) {

            const heart = document.createElement("span");

            heart.className = "falling-heart";

            heart.textContent =
                emojis[Math.floor(Math.random() * emojis.length)];

            const duration = 2.8 + Math.random() * 2.1;
            const delay = Math.random() * 0.8;

            heart.style.setProperty(
                "--left",
                `${Math.random() * 100}%`
            );

            heart.style.setProperty(
                "--size",
                `${19 + Math.random() * 28}px`
            );

            heart.style.setProperty(
                "--drift",
                `${Math.random() * 240 - 120}px`
            );

            heart.style.setProperty(
                "--rotation",
                `${Math.random() * 900 - 450}deg`
            );

            heart.style.setProperty(
                "--duration",
                `${duration}s`
            );

            heart.style.setProperty(
                "--delay",
                `${delay}s`
            );

            fallingHearts.appendChild(heart);

            window.setTimeout(() => heart.remove(), (duration + delay) * 1000 + 500);
        }
    }


    function typeLetter() {

        typedMessage.textContent = "";
        nextButton.hidden = true;

        const characters = Array.from(message);

        if (reduceMotion) {
            typedMessage.textContent = message;
            nextButton.hidden = false;
            return;
        }

        let index = 0;

        function writeNextCharacter() {

            if (index < characters.length) {

                typedMessage.textContent += characters[index];

                index++;

                window.setTimeout(writeNextCharacter, 35);

            } else {

                nextButton.hidden = false;

            }
        }

        writeNextCharacter();
    }


    startButton.addEventListener("click", function () {

        if (letterScreen.classList.contains("active")) {
            return;
        }

        const rect = startButton.getBoundingClientRect();

        welcomeScreen.classList.remove("active");
        welcomeScreen.setAttribute("aria-hidden", "true");

        letterScreen.classList.add("active");
        letterScreen.setAttribute("aria-hidden", "false");

        createParticleHeart();

        createBurst(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            30
        );

    });


    heartButton.addEventListener("click", function () {

        if (heartPopped) {
            return;
        }

        heartClicks++;

        heartButton.classList.remove("is-tapping");
        void heartButton.offsetWidth;
        heartButton.classList.add("is-tapping");

        const rect = heartButton.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        createBurst(centerX, centerY, 10 + heartClicks * 2);

        if (heartClicks < clicksNeeded) {

            heartHint.textContent =
                `Biraz daha... ${heartClicks}/${clicksNeeded} ♡`;

            return;
        }

        heartPopped = true;
        heartButton.disabled = true;

        heartButton.classList.add("is-popping");
        heartStage.classList.add("is-popping");

        heartHint.textContent = "";

        createBurst(centerX, centerY, 75);
        dropHearts(65);

        window.setTimeout(function () {

            heartStage.classList.add("heart-gone");

        }, reduceMotion ? 50 : 750);

        window.setTimeout(function () {

            letterCard.hidden = false;

            typeLetter();

        }, reduceMotion ? 100 : 1450);

    });


    nextButton.addEventListener("click", function () {

        letterScreen.classList.remove("active");
        letterScreen.setAttribute("aria-hidden", "true");

        finalScreen.hidden = false;
        finalScreen.classList.add("active");
        finalScreen.setAttribute("aria-hidden", "false");

        createBurst(
            window.innerWidth / 2,
            window.innerHeight / 2,
            50
        );

    });


    yesButton.addEventListener("click", function () {

        answerMessage.textContent =
            "Napıuon lan güzellik 🤍";

        createBurst(
            window.innerWidth / 2,
            window.innerHeight / 2,
            55
        );

    });


    maybeButton.addEventListener("click", function () {

        answerMessage.textContent =
            "Üzüldümm :((  ";

    });

});