"use strict";

/* =========================================================
   VALENTINE CINEMATIC WEBSITE
   Part 3 — script.js
========================================================= */


/* =========================================================
   DOM ELEMENTS
========================================================= */

const progressBar = document.getElementById("progress-bar");

const starsContainer = document.getElementById("stars");

const petalsContainer =
    document.getElementById("floating-petals");

const musicButton =
    document.getElementById("musicButton");

const backgroundMusic =
    document.getElementById("backgroundMusic");

const yesButton =
    document.getElementById("yesButton");

const thinkButton =
    document.getElementById("thinkButton");

const modal =
    document.getElementById("responseModal");

const modalOverlay =
    document.getElementById("modalOverlay");

const modalClose =
    document.getElementById("modalClose");

const modalYes =
    document.getElementById("modalYes");

const modalTitle =
    document.getElementById("modalTitle");

const modalMessage =
    document.getElementById("modalMessage");

const heartExplosion =
    document.getElementById("heartExplosion");


/* =========================================================
   1. CREATE STAR FIELD
========================================================= */

function createStars() {

    if (!starsContainer) {
        return;
    }

    const starCount =
        window.innerWidth < 700
            ? 65
            : 120;

    const fragment =
        document.createDocumentFragment();

    for (let i = 0; i < starCount; i++) {

        const star =
            document.createElement("span");

        star.className = "star";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        const size =
            Math.random() * 2 + 1;

        star.style.width =
            size + "px";

        star.style.height =
            size + "px";

        star.style.animationDelay =
            Math.random() * 4 + "s";

        star.style.animationDuration =
            2 + Math.random() * 4 + "s";

        fragment.appendChild(star);
    }

    starsContainer.appendChild(fragment);
}

createStars();


/* =========================================================
   2. FLOATING PETALS / HEARTS
========================================================= */

function createFloatingPetal() {

    if (!petalsContainer) {
        return;
    }

    const petal =
        document.createElement("div");

    petal.className = "petal";

    const startLeft =
        Math.random() * 100;

    const size =
        6 + Math.random() * 7;

    const duration =
        7 + Math.random() * 8;

    const delay =
        Math.random() * 1.5;

    petal.style.left =
        startLeft + "%";

    petal.style.width =
        size + "px";

    petal.style.height =
        size * 1.35 + "px";

    petal.style.animationDuration =
        duration + "s";

    petal.style.animationDelay =
        delay + "s";

    petal.style.opacity =
        0.25 + Math.random() * 0.55;

    petalsContainer.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, (duration + delay + 1) * 1000);
}


/*
 * Start with a few petals.
 */

for (let i = 0; i < 10; i++) {

    setTimeout(
        createFloatingPetal,
        i * 350
    );
}


/*
 * Continue creating petals.
 */

setInterval(
    createFloatingPetal,
    850
);


/* =========================================================
   3. SCROLL PROGRESS BAR
========================================================= */

function updateScrollProgress() {

    if (!progressBar) {
        return;
    }

    const scrollTop =
        window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    if (documentHeight <= 0) {

        progressBar.style.width = "0%";

        return;
    }

    const progress =
        (scrollTop / documentHeight) * 100;

    progressBar.style.width =
        Math.min(progress, 100) + "%";
}

window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);

updateScrollProgress();


/* =========================================================
   4. SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    /*
                     * We only need to reveal an element
                     * once.
                     */

                    revealObserver.unobserve(
                        entry.target
                    );
                }

            });

        },
        {
            threshold: 0.15,

            rootMargin:
                "0px 0px -50px 0px"
        }
    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =========================================================
   5. CINEMATIC STAGGER FOR MEMORY CARDS
========================================================= */

const memoryCards =
    document.querySelectorAll(".memory-card");

memoryCards.forEach(
    (card, index) => {

        card.style.transitionDelay =
            `${index * 100}ms`;

    }
);


/* =========================================================
   6. GENERIC SCENE NAVIGATION
========================================================= */

const nextButtons =
    document.querySelectorAll(
        "[data-next]"
    );

nextButtons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const targetId =
                button.dataset.next;

            const target =
                document.getElementById(
                    targetId
                );

            if (!target) {
                return;
            }

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );

});


/* =========================================================
   7. MUSIC CONTROL
========================================================= */

let musicPlaying = false;


/*
 * Change icon depending on state.
 */

function updateMusicIcon() {

    if (!musicButton) {
        return;
    }

    const icon =
        musicButton.querySelector("i");

    if (!icon) {
        return;
    }

    if (musicPlaying) {

        icon.className =
            "fa-solid fa-volume-high";

        musicButton.classList.add(
            "playing"
        );

        musicButton.setAttribute(
            "aria-label",
            "Pause music"
        );

    } else {

        icon.className =
            "fa-solid fa-volume-xmark";

        musicButton.classList.remove(
            "playing"
        );

        musicButton.setAttribute(
            "aria-label",
            "Play music"
        );
    }
}


/*
 * Music button.
 */

if (musicButton && backgroundMusic) {

    musicButton.addEventListener(
        "click",
        async () => {

            try {

                if (backgroundMusic.paused) {

                    await backgroundMusic.play();

                    musicPlaying = true;

                } else {

                    backgroundMusic.pause();

                    musicPlaying = false;
                }

                updateMusicIcon();

            } catch (error) {

                /*
                 * Browsers may block audio until
                 * the user interacts with the page.
                 */

                console.warn(
                    "Music could not be started.",
                    error
                );

                musicPlaying = false;

                updateMusicIcon();

                showMusicNotice();

            }

        }
    );
}


/* =========================================================
   8. MUSIC NOTICE
========================================================= */

function showMusicNotice() {

    const existing =
        document.querySelector(
            ".music-notice"
        );

    if (existing) {
        return;
    }

    const notice =
        document.createElement("div");

    notice.className =
        "music-notice";

    notice.innerHTML = `
        <span>
            Add your music file here:
            <strong>assets/music.mp3</strong>
        </span>
    `;

    Object.assign(
        notice.style,
        {
            position: "fixed",
            left: "50%",
            bottom: "30px",
            transform: "translateX(-50%)",
            zIndex: "2000",
            padding: "12px 18px",
            border: "1px solid rgba(255,255,255,.15)",
            background: "rgba(15,3,7,.94)",
            color: "rgba(255,255,255,.75)",
            fontSize: "11px",
            letterSpacing: ".05em",
            backdropFilter: "blur(15px)",
            boxShadow:
                "0 20px 50px rgba(0,0,0,.5)"
        }
    );

    document.body.appendChild(notice);

    setTimeout(() => {

        notice.style.opacity = "0";

        notice.style.transition =
            "opacity .4s ease";

        setTimeout(
            () => notice.remove(),
            450
        );

    }, 3500);
}


/* =========================================================
   9. RESPONSE MODAL
========================================================= */

let thoughtIndex = 0;

const thoughtMessages = [

    {
        title: "That's okay...",
        message:
            "Some answers deserve a little time. I can wait."
    },

    {
        title: "Take your time.",
        message:
            "I wasn't expecting an instant answer. I just wanted you to know how I feel."
    },

    {
        title: "Just one little thing...",
        message:
            "While you think about it, know that this question came from a very honest heart."
    },

    {
        title: "Still thinking?",
        message:
            "That's completely okay. I'll be right here, hoping for a beautiful chapter."
    }

];


function openModal() {

    if (!modal) {
        return;
    }

    const current =
        thoughtMessages[
            thoughtIndex %
            thoughtMessages.length
        ];

    if (modalTitle) {

        modalTitle.textContent =
            current.title;
    }

    if (modalMessage) {

        modalMessage.textContent =
            current.message;
    }

    modal.classList.add("active");

    modal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.style.overflow =
        "hidden";

    thoughtIndex++;
}


function closeModal() {

    if (!modal) {
        return;
    }

    modal.classList.remove("active");

    modal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";
}


/*
 * Think button.
 */

if (thinkButton) {

    thinkButton.addEventListener(
        "click",
        openModal
    );
}


/*
 * Close button.
 */

if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeModal
    );
}


/*
 * Overlay click.
 */

if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        closeModal
    );
}


/*
 * Escape key.
 */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("active")
        ) {

            closeModal();
        }

    }
);


/* =========================================================
   10. FINAL LOVE RESPONSE
========================================================= */

let alreadyAccepted = false;


function showLove() {

    if (alreadyAccepted) {
        return;
    }

    alreadyAccepted = true;

    createHeartExplosion();

    /*
     * Change button text.
     */

    if (yesButton) {

        yesButton.innerHTML = `
            <span class="button-heart">♥</span>
            <span>Our story begins ❤️</span>
        `;

        yesButton.disabled = true;

        yesButton.style.cursor =
            "default";
    }


    /*
     * Small delay makes the heart
     * explosion visible before scrolling.
     */

    setTimeout(() => {

        const finalScene =
            document.getElementById(
                "finalScene"
            );

        if (finalScene) {

            finalScene.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }, 650);
}


/*
 * YES button.
 */

if (yesButton) {

    yesButton.addEventListener(
        "click",
        showLove
    );
}


/*
 * Modal YES button also accepts.
 */

if (modalYes) {

    modalYes.addEventListener(
        "click",
        () => {

            closeModal();

            setTimeout(
                showLove,
                250
            );

        }
    );
}


/* =========================================================
   11. HEART EXPLOSION
========================================================= */

function createHeartExplosion() {

    if (!heartExplosion) {
        return;
    }

    /*
     * Remove previous hearts.
     */

    heartExplosion.innerHTML = "";

    const heartCount =
        window.innerWidth < 700
            ? 45
            : 80;

    const fragment =
        document.createDocumentFragment();

    for (
        let i = 0;
        i < heartCount;
        i++
    ) {

        const heart =
            document.createElement("span");

        heart.className =
            "explosion-heart";

        heart.textContent =
            Math.random() > 0.25
                ? "♥"
                : "❤";

        /*
         * Random direction.
         */

        const angle =
            Math.random() *
            Math.PI *
            2;

        const distance =
            180 +
            Math.random() *
            (
                window.innerWidth *
                0.55
            );

        const x =
            Math.cos(angle) *
            distance;

        const y =
            Math.sin(angle) *
            distance;

        const scale =
            0.5 +
            Math.random() *
            1.3;

        const rotation =
            -180 +
            Math.random() * 360;

        heart.style.setProperty(
            "--x",
            `${x}px`
        );

        heart.style.setProperty(
            "--y",
            `${y}px`
        );

        heart.style.setProperty(
            "--scale",
            scale
        );

        heart.style.setProperty(
            "--rotation",
            `${rotation}deg`
        );

        heart.style.animationDelay =
            `${Math.random() * 180}ms`;

        heart.style.fontSize =
            `${12 + Math.random() * 22}px`;

        fragment.appendChild(heart);
    }

    heartExplosion.appendChild(
        fragment
    );


    /*
     * Clean up after animation.
     */

    setTimeout(() => {

        heartExplosion.innerHTML = "";

    }, 2600);
}


/* =========================================================
   12. CINEMATIC PARALLAX
========================================================= */

let ticking = false;

function updateParallax() {

    const scrollY =
        window.scrollY;

    /*
     * Background glows.
     */

    const glows =
        document.querySelectorAll(
            ".background-glow"
        );

    glows.forEach(
        (glow, index) => {

            const speed =
                0.02 +
                index * 0.012;

            glow.style.transform =
                `translate3d(
                    0,
                    ${scrollY * speed}px,
                    0
                )`;

        }
    );


    /*
     * Opening title subtle movement.
     */

    const opening =
        document.querySelector(
            ".opening-content"
        );

    if (opening) {

        const openingScene =
            document.getElementById(
                "scene1"
            );

        if (openingScene) {

            const rect =
                openingScene.getBoundingClientRect();

            const progress =
                -rect.top /
                window.innerHeight;

            if (
                progress >= -0.5 &&
                progress <= 1
            ) {

                opening.style.transform =
                    `translate3d(
                        0,
                        ${progress * 70}px,
                        0
                    ) scale(
                        ${1 - Math.max(progress, 0) * 0.04}
                    )`;

                opening.style.opacity =
                    `${1 - Math.max(progress, 0) * 0.75}`;
            }

        }

    }


    ticking = false;
}


window.addEventListener(
    "scroll",
    () => {

        if (!ticking) {

            window.requestAnimationFrame(
                updateParallax
            );

            ticking = true;
        }

    },
    { passive: true }
);


/* =========================================================
   13. SCENE ACTIVE STATE
========================================================= */

const scenes =
    document.querySelectorAll(
        ".scene"
    );

const sceneObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "scene-active"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.45
        }
    );


scenes.forEach((scene) => {

    sceneObserver.observe(scene);

});


/* =========================================================
   14. SUBTLE MOUSE MOVEMENT
========================================================= */

if (
    window.matchMedia(
        "(pointer: fine)"
    ).matches
) {

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;


    window.addEventListener(
        "mousemove",
        (event) => {

            mouseX =
                (
                    event.clientX /
                    window.innerWidth
                    - 0.5
                );

            mouseY =
                (
                    event.clientY /
                    window.innerHeight
                    - 0.5
                );

        },
        { passive: true }
    );


    function animateMouseEffect() {

        currentX +=
            (mouseX - currentX) *
            0.035;

        currentY +=
            (mouseY - currentY) *
            0.035;


        const opening =
            document.querySelector(
                ".opening-content"
            );

        if (
            opening &&
            window.scrollY <
            window.innerHeight
        ) {

            opening.style.setProperty(
                "--mouse-x",
                `${currentX * 12}px`
            );

            opening.style.setProperty(
                "--mouse-y",
                `${currentY * 12}px`
            );

            /*
             * CSS transform is only used if
             * the element is not currently being
             * controlled by the reveal animation.
             */

            if (
                opening.classList.contains(
                    "visible"
                )
            ) {

                opening.style.transform =
                    `translate3d(
                        ${currentX * 8}px,
                        ${currentY * 8}px,
                        0
                    )`;
            }
        }


        requestAnimationFrame(
            animateMouseEffect
        );
    }


    animateMouseEffect();
}


/* =========================================================
   15. BUTTON RIPPLE EFFECT
========================================================= */

const interactiveButtons =
    document.querySelectorAll(
        "button"
    );


interactiveButtons.forEach(
    (button) => {

        button.addEventListener(
            "pointerdown",
            (event) => {

                const rect =
                    button.getBoundingClientRect();

                const ripple =
                    document.createElement(
                        "span"
                    );

                ripple.className =
                    "button-ripple";

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                ripple.style.left =
                    `${x}px`;

                ripple.style.top =
                    `${y}px`;

                Object.assign(
                    ripple.style,
                    {
                        position: "absolute",
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background:
                            "rgba(255,255,255,.25)",
                        transform:
                            "translate(-50%,-50%) scale(0)",
                        pointerEvents: "none",
                        animation:
                            "buttonRipple .6s ease-out forwards"
                    }
                );

                /*
                 * Make button capable of
                 * containing ripple.
                 */

                if (
                    getComputedStyle(button)
                        .position ===
                    "static"
                ) {

                    button.style.position =
                        "relative";
                }

                button.style.overflow =
                    "hidden";

                button.appendChild(
                    ripple
                );

                setTimeout(
                    () => ripple.remove(),
                    700
                );

            }
        );

    }
);


/* =========================================================
   16. ADD RIPPLE KEYFRAME
========================================================= */

const rippleStyle =
    document.createElement("style");

rippleStyle.textContent = `
    @keyframes buttonRipple {

        0% {
            transform:
                translate(-50%, -50%)
                scale(0);

            opacity: 0.8;
        }

        100% {
            transform:
                translate(-50%, -50%)
                scale(25);

            opacity: 0;
        }
    }
`;

document.head.appendChild(
    rippleStyle
);


/* =========================================================
   17. INITIAL PAGE STATE
========================================================= */

window.addEventListener(
    "load",
    () => {

        /*
         * Reveal opening scene.
         */

        const openingReveal =
            document.querySelector(
                "#scene1 .reveal"
            );

        if (openingReveal) {

            setTimeout(
                () => {

                    openingReveal.classList.add(
                        "visible"
                    );

                },
                350
            );

        }

        /*
         * Start progress calculation.
         */

        updateScrollProgress();

    }
);


/* =========================================================
   18. PREVENT DOUBLE CLICK ACCEPTANCE
========================================================= */

if (yesButton) {

    yesButton.addEventListener(
        "dblclick",
        (event) => {

            event.preventDefault();

        }
    );
}


/* =========================================================
   19. HANDLE PAGE VISIBILITY
========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.hidden &&
            backgroundMusic &&
            !backgroundMusic.paused
        ) {

            backgroundMusic.pause();

            musicPlaying = false;

            updateMusicIcon();
        }

    }
);


/* =========================================================
   20. FINAL CONSOLE MESSAGE
========================================================= */

console.log(
    "%c♥ Our Story ♥",
    `
        color: #ff557c;
        font-size: 22px;
        font-weight: bold;
    `
);

console.log(
    "A little story written with love."
);