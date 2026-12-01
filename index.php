<?php
/*
|--------------------------------------------------------------------------
| Valentine Love Proposal
| Part 1 - Main PHP Page
|--------------------------------------------------------------------------
|
| This page is intentionally self-contained.
| CSS and JavaScript will be added separately in Part 2/3.
|
*/
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <meta
        name="description"
        content="A cinematic love story written from the heart."
    >

    <title>Our Story ❤️</title>

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@400;500;600;700&display=swap"
        rel="stylesheet"
    >

    <!-- Font Awesome -->
    <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
    >

    <!-- Main stylesheet -->
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <!-- =========================================================
         BACKGROUND
    ========================================================== -->

    <div class="background">

        <div class="background-glow glow-one"></div>
        <div class="background-glow glow-two"></div>
        <div class="background-glow glow-three"></div>

        <div id="stars"></div>

        <div id="floating-petals"></div>

    </div>


    <!-- =========================================================
         TOP PROGRESS BAR
    ========================================================== -->

    <div class="scroll-progress">
        <div id="progress-bar"></div>
    </div>


    <!-- =========================================================
         NAVIGATION / CONTROLS
    ========================================================== -->

    <header class="top-controls">

        <div class="brand-mark">
            <span class="brand-heart">♥</span>
            <span>OUR STORY</span>
        </div>

        <button
            class="music-button"
            id="musicButton"
            type="button"
            aria-label="Toggle music"
        >
            <i class="fa-solid fa-volume-xmark"></i>
        </button>

    </header>


    <!-- =========================================================
         AUDIO
    ========================================================== -->

    <audio
        id="backgroundMusic"
        loop
        preload="auto"
    >
        <source src="assets/music.mp3" type="audio/mpeg">
    </audio>


    <!-- =========================================================
         MAIN STORY
    ========================================================== -->

    <main>


        <!-- =====================================================
             SCENE 01 — OPENING
        ====================================================== -->

        <section
            class="scene opening-scene"
            id="scene1"
        >

            <div class="scene-number">
                01
            </div>

            <div class="opening-content reveal">

                <p class="eyebrow">
                    A LITTLE STORY
                </p>

                <h1>
                    Some stories
                    <br>
                    <span>are never planned.</span>
                </h1>

                <div class="title-line"></div>

                <p class="opening-description">
                    They simply begin...
                    <br>
                    and somehow become
                    <em>everything.</em>
                </p>

                <button
                    class="scroll-button"
                    data-next="scene2"
                    type="button"
                >
                    <span>Begin the story</span>
                    <i class="fa-solid fa-arrow-down"></i>
                </button>

            </div>

            <div class="scroll-indicator">

                <span>SCROLL</span>

                <div class="scroll-line"></div>

            </div>

        </section>


        <!-- =====================================================
             SCENE 02 — THE BEGINNING
        ====================================================== -->

        <section
            class="scene story-scene"
            id="scene2"
        >

            <div class="scene-number">
                02
            </div>

            <div class="story-layout">

                <div class="side-label left-label">
                    <span>THE BEGINNING</span>
                </div>

                <div class="story-content reveal">

                    <p class="small-heading">
                        IT STARTED QUIETLY
                    </p>

                    <h2>
                        I don't remember
                        <br>
                        the exact moment.
                    </h2>

                    <p class="large-text">
                        There wasn't a special day.
                        There wasn't a dramatic moment.
                    </p>

                    <p class="story-text">
                        You simply became a part of my days.
                        A conversation here.
                        A smile there.
                        A little thought that stayed
                        longer than it should have.
                    </p>

                    <div class="quote-mark">
                        “
                    </div>

                </div>

                <div class="side-label right-label">
                    <span>01 — 09</span>
                </div>

            </div>

        </section>


        <!-- =====================================================
             SCENE 03 — BECOMING SOMETHING
        ====================================================== -->

        <section
            class="scene emotional-scene"
            id="scene3"
        >

            <div class="scene-number">
                03
            </div>

            <div class="emotional-content reveal">

                <p class="small-heading">
                    SOMEWHERE ALONG THE WAY
                </p>

                <h2>
                    You became
                    <br>
                    <span>my favorite thought.</span>
                </h2>

                <div class="emotional-divider">
                    <span></span>
                    <i class="fa-solid fa-heart"></i>
                    <span></span>
                </div>

                <p class="emotional-text">
                    I started looking for your name
                    in my notifications.
                </p>

                <p class="emotional-text">
                    I started remembering
                    the little things you said.
                </p>

                <p class="emotional-text">
                    And somehow...
                    talking to you started making
                    ordinary days feel different.
                </p>

            </div>

        </section>


        <!-- =====================================================
             SCENE 04 — LITTLE THINGS
        ====================================================== -->

        <section
            class="scene memories-scene"
            id="scene4"
        >

            <div class="scene-number">
                04
            </div>

            <div class="memories-container">

                <div class="memories-heading reveal">

                    <p class="small-heading">
                        THE LITTLE THINGS
                    </p>

                    <h2>
                        Maybe love
                        <br>
                        hides in the details.
                    </h2>

                </div>


                <div class="memory-grid">

                    <article class="memory-card reveal">

                        <span class="memory-number">
                            01
                        </span>

                        <div class="memory-icon">
                            <i class="fa-regular fa-comment"></i>
                        </div>

                        <h3>
                            Your words
                        </h3>

                        <p>
                            Conversations that somehow
                            never felt long enough.
                        </p>

                    </article>


                    <article class="memory-card reveal">

                        <span class="memory-number">
                            02
                        </span>

                        <div class="memory-icon">
                            <i class="fa-regular fa-face-smile"></i>
                        </div>

                        <h3>
                            Your smile
                        </h3>

                        <p>
                            The kind of smile that can
                            quietly change an entire day.
                        </p>

                    </article>


                    <article class="memory-card reveal">

                        <span class="memory-number">
                            03
                        </span>

                        <div class="memory-icon">
                            <i class="fa-regular fa-heart"></i>
                        </div>

                        <h3>
                            Your presence
                        </h3>

                        <p>
                            Somehow, everything feels
                            a little better when you're around.
                        </p>

                    </article>


                    <article class="memory-card reveal">

                        <span class="memory-number">
                            04
                        </span>

                        <div class="memory-icon">
                            <i class="fa-regular fa-star"></i>
                        </div>

                        <h3>
                            The little moments
                        </h3>

                        <p>
                            Small moments that became
                            memories without asking.
                        </p>

                    </article>

                </div>

            </div>

        </section>


        <!-- =====================================================
             SCENE 05 — SECRET
        ====================================================== -->

        <section
            class="scene secret-scene"
            id="scene5"
        >

            <div class="scene-number">
                05
            </div>

            <div class="secret-content reveal">

                <div class="secret-symbol">

                    <span></span>

                    <i class="fa-solid fa-heart"></i>

                    <span></span>

                </div>

                <p class="small-heading">
                    THERE IS SOMETHING
                </p>

                <h2>
                    I've been keeping
                    <br>
                    inside my heart.
                </h2>

                <p>
                    For a long time,
                    I wasn't sure whether
                    I should say it.
                </p>

                <p>
                    Maybe I was scared
                    of changing what we already had.
                </p>

                <div class="typing-line">
                    But some feelings
                    <span>don't stay quiet forever.</span>
                </div>

            </div>

        </section>


        <!-- =====================================================
             SCENE 06 — QUESTION
        ====================================================== -->

        <section
            class="scene question-scene"
            id="scene6"
        >

            <div class="scene-number">
                06
            </div>

            <div class="question-content reveal">

                <p class="small-heading">
                    SO I ASKED MYSELF
                </p>

                <h2>
                    Should I say it?
                </h2>

                <div class="question-options">

                    <button
                        class="question-card"
                        type="button"
                        data-next="scene7"
                    >

                        <span class="option-number">
                            01
                        </span>

                        <span class="option-text">
                            Keep it hidden.
                        </span>

                        <i class="fa-solid fa-arrow-right"></i>

                    </button>


                    <button
                        class="question-card"
                        type="button"
                        data-next="scene7"
                    >

                        <span class="option-number">
                            02
                        </span>

                        <span class="option-text">
                            Finally say it.
                        </span>

                        <i class="fa-solid fa-arrow-right"></i>

                    </button>

                </div>

                <p class="question-note">
                    My heart already knew the answer.
                </p>

            </div>

        </section>


        <!-- =====================================================
             SCENE 07 — CONFESSION
        ====================================================== -->

        <section
            class="scene confession-scene"
            id="scene7"
        >

            <div class="scene-number">
                07
            </div>

            <div class="confession-content reveal">

                <div class="heart-orbit">

                    <div class="orbit-heart">
                        ♥
                    </div>

                </div>

                <p class="small-heading">
                    HERE IT IS
                </p>

                <h2>
                    Somewhere along the way...
                </h2>

                <p class="confession-main">
                    I fell for you.
                </p>

                <p class="confession-sub">
                    Not because of one perfect moment.
                    <br>
                    But because of a hundred little ones.
                </p>

                <div class="confession-signature">
                    With all my heart.
                </div>

            </div>

        </section>


        <!-- =====================================================
             SCENE 08 — PROPOSAL
        ====================================================== -->

        <section
            class="scene proposal-scene"
            id="scene8"
        >

            <div class="scene-number">
                08
            </div>

            <div class="proposal-content reveal">

                <div class="proposal-top">

                    <span class="proposal-line"></span>

                    <span>
                        THIS IS THE PART
                    </span>

                    <span class="proposal-line"></span>

                </div>

                <h2>
                    I don't want
                    <br>
                    a perfect story.
                </h2>

                <p class="proposal-large">
                    I want
                    <span>our</span> story.
                </p>

                <p class="proposal-description">
                    A story with laughter,
                    silly conversations,
                    unexpected moments,
                    difficult days,
                    beautiful days,
                    and everything in between.
                </p>

                <div class="proposal-question">

                    <p>
                        Will you write
                        the rest of it with me?
                    </p>

                </div>

                <button
                    class="continue-button"
                    data-next="scene9"
                    type="button"
                >
                    <span>There is one more thing...</span>
                    <i class="fa-solid fa-arrow-down"></i>
                </button>

            </div>

        </section>


        <!-- =====================================================
             SCENE 09 — THE ANSWER
        ====================================================== -->

        <section
            class="scene answer-scene"
            id="scene9"
        >

            <div class="scene-number">
                09
            </div>

            <div class="answer-content reveal">

                <p class="small-heading">
                    SO HERE I AM
                </p>

                <h2>
                    One question.
                </h2>

                <p class="answer-subtitle">
                    And this time,
                    I'm saying it out loud.
                </p>

                <div class="main-question">
                    Do you love me?
                    <span>♥</span>
                </div>

                <div class="answer-buttons">

                    <button
                        class="answer-button yes-button"
                        id="yesButton"
                        type="button"
                    >

                        <span class="button-heart">
                            ♥
                        </span>

                        <span>
                            With you ❤️
                        </span>

                    </button>


                    <button
                        class="answer-button think-button"
                        id="thinkButton"
                        type="button"
                    >

                        <span>
                            Let me think...
                        </span>

                    </button>

                </div>

                <p class="answer-note">
                    Whatever your answer,
                    this moment will always mean something to me.
                </p>

            </div>

        </section>


        <!-- =====================================================
             FINAL SCENE
        ====================================================== -->

        <section
            class="scene final-scene"
            id="finalScene"
        >

            <div class="final-glow"></div>

            <div class="final-content">

                <div class="final-heart">
                    ♥
                </div>

                <p class="small-heading">
                    AND THEN...
                </p>

                <h2>
                    This is no longer
                    <br>
                    <span>my story.</span>
                </h2>

                <div class="final-divider">
                    <span></span>
                    <i class="fa-solid fa-heart"></i>
                    <span></span>
                </div>

                <h1>
                    It's <em>our</em> story.
                </h1>

                <p class="final-message">
                    Two people.
                    <br>
                    One beautiful beginning.
                    <br>
                    And hopefully...
                    <br>
                    countless chapters ahead.
                </p>

                <div class="forever-text">
                    Maybe this is where
                    forever begins.
                </div>

                <div class="final-signature">
                    <span>♥</span>
                    Always yours
                    <span>♥</span>
                </div>

            </div>

            <div class="final-footer">
                Made with love · 2026
            </div>

        </section>

    </main>


    <!-- =========================================================
         THINKING / RESPONSE MODAL
    ========================================================== -->

    <div
        class="response-modal"
        id="responseModal"
        aria-hidden="true"
    >

        <div class="modal-overlay" id="modalOverlay"></div>

        <div class="modal-box">

            <button
                class="modal-close"
                id="modalClose"
                type="button"
                aria-label="Close"
            >
                <i class="fa-solid fa-xmark"></i>
            </button>

            <div class="modal-heart">
                ♥
            </div>

            <p class="small-heading">
                TAKE YOUR TIME
            </p>

            <h3 id="modalTitle">
                That's okay...
            </h3>

            <p id="modalMessage">
                Some answers deserve a little time.
            </p>

            <button
                class="modal-yes"
                id="modalYes"
                type="button"
            >
                <span>Okay... I'm with you ❤️</span>
            </button>

        </div>

    </div>


    <!-- =========================================================
         HIDDEN HEART CONTAINER
    ========================================================== -->

    <div
        id="heartExplosion"
        class="heart-explosion"
    ></div>


    <!-- =========================================================
         FOOTER
    ========================================================== -->

    <footer class="site-footer">

        <p>
            A little piece of my heart,
            written just for you.
        </p>

    </footer>


    <!-- =========================================================
         JAVASCRIPT
    ========================================================== -->

    <script src="script.js"></script>

</body>
</html>