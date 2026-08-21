/* ============================================
   ELEMENTS
============================================ */

const introScreen =
    document.getElementById("introScreen");

const countdownScreen =
    document.getElementById("countdownScreen");

const letterScreen =
    document.getElementById("letterScreen");

const birthdayScreen =
    document.getElementById("birthdayScreen");

const startButton =
    document.getElementById("startButton");

const countdownNumber =
    document.getElementById("countdownNumber");

const envelope =
    document.getElementById("envelope");

const openLetter =
    document.getElementById("openLetter");

const musicButton =
    document.getElementById("musicButton");

const balloons =
    document.getElementById("balloons");

const confetti =
    document.getElementById("confetti");


/* ============================================
   AUDIO ENGINE
============================================ */

let audioContext = null;

let masterGain = null;

let musicPlaying = false;

let musicLoop = null;


function initAudio() {

    if (!audioContext) {

        audioContext =
            new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

        masterGain =
            audioContext.createGain();

        masterGain.gain.value = .42;

        masterGain.connect(
            audioContext.destination
        );
    }

    if (
        audioContext.state === "suspended"
    ) {

        audioContext.resume();
    }
}


/* ============================================
   COUNTDOWN SOUND
   Âm thanh cinematic
============================================ */

function playCountdownSound(number) {

    initAudio();

    const now =
        audioContext.currentTime;

    /*
       Tần số tăng dần theo số
    */

    const frequencies = {

        5: 392.00,

        4: 440.00,

        3: 523.25,

        2: 659.25,

        1: 783.99
    };

    const frequency =
        frequencies[number];


    /* Main chime */

    const osc =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();

    osc.type = "sine";

    osc.frequency.setValueAtTime(
        frequency,
        now
    );

    osc.frequency.exponentialRampToValueAtTime(
        frequency * 1.04,
        now + .45
    );


    gain.gain.setValueAtTime(
        .001,
        now
    );

    gain.gain.exponentialRampToValueAtTime(
        .32,
        now + .025
    );

    gain.gain.exponentialRampToValueAtTime(
        .001,
        now + .8
    );


    osc.connect(gain);

    gain.connect(
        masterGain
    );

    osc.start(now);

    osc.stop(
        now + .85
    );


    /*
       Echo nhẹ
    */

    const echo =
        audioContext.createOscillator();

    const echoGain =
        audioContext.createGain();

    echo.type = "triangle";

    echo.frequency.value =
        frequency * 2;


    echoGain.gain.setValueAtTime(
        .001,
        now + .05
    );

    echoGain.gain.exponentialRampToValueAtTime(
        .08,
        now + .1
    );

    echoGain.gain.exponentialRampToValueAtTime(
        .001,
        now + .6
    );


    echo.connect(echoGain);

    echoGain.connect(
        masterGain
    );

    echo.start(
        now + .05
    );

    echo.stop(
        now + .65
    );
}


/* ============================================
   FINAL COUNTDOWN SOUND
============================================ */

function playFinalChime() {

    initAudio();

    const now =
        audioContext.currentTime;


    /*
       Hợp âm C major
    */

    const notes = [
        523.25,
        659.25,
        783.99,
        1046.50
    ];


    notes.forEach(
        (frequency, index) => {

            const osc =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();


            osc.type =
                index === 0
                    ? "sine"
                    : "triangle";


            osc.frequency.value =
                frequency;


            const start =
                now + index * .10;


            gain.gain.setValueAtTime(
                .001,
                start
            );

            gain.gain.exponentialRampToValueAtTime(
                .28,
                start + .04
            );

            gain.gain.exponentialRampToValueAtTime(
                .001,
                start + 2
            );


            osc.connect(gain);

            gain.connect(
                masterGain
            );


            osc.start(start);

            osc.stop(
                start + 2.1
            );
        }
    );


    /*
       Sparkle
    */

    setTimeout(
        () => {

            playSparkles();

        },
        300
    );
}


function playSparkles() {

    initAudio();

    const now =
        audioContext.currentTime;

    const sparkleNotes = [
        1046.50,
        1318.51,
        1567.98
    ];


    sparkleNotes.forEach(
        (frequency, index) => {

            const osc =
                audioContext.createOscillator();

            const gain =
                audioContext.createGain();


            osc.type =
                "sine";

            osc.frequency.value =
                frequency;


            const start =
                now + index * .13;


            gain.gain.setValueAtTime(
                .001,
                start
            );

            gain.gain.exponentialRampToValueAtTime(
                .12,
                start + .03
            );

            gain.gain.exponentialRampToValueAtTime(
                .001,
                start + .8
            );


            osc.connect(gain);

            gain.connect(
                masterGain
            );


            osc.start(start);

            osc.stop(
                start + .85
            );
        }
    );
}


/* ============================================
   START
============================================ */

startButton.addEventListener(
    "click",
    () => {

        initAudio();

        introScreen.classList.remove(
            "active"
        );


        setTimeout(
            () => {

                countdownScreen.classList.add(
                    "active"
                );

                startCountdown();

            },
            800
        );
    }
);


/* ============================================
   COUNTDOWN 5 GIÂY
============================================ */

function startCountdown() {

    let number = 5;


    showCountdown(number);


    const timer =
        setInterval(
            () => {

                number--;


                if (number >= 1) {

                    showCountdown(
                        number
                    );

                }
                else {

                    clearInterval(timer);


                    countdownNumber.textContent =
                        "✨";


                    countdownNumber.style.animation =
                        "numberIn .9s ease";


                    playFinalChime();


                    setTimeout(
                        showLetter,
                        1800
                    );
                }

            },
            1000
        );
}


/* ============================================
   SHOW COUNTDOWN NUMBER
============================================ */

function showCountdown(number) {

    countdownNumber.textContent =
        number;


    countdownNumber.style.animation =
        "none";


    void countdownNumber.offsetWidth;


    countdownNumber.style.animation =
        "numberIn .9s ease";


    /*
       âm thanh tương ứng
    */

    playCountdownSound(number);


    /*
       progress bar
    */

    const progress =
        document.querySelector(
            ".countdown-progress span"
        );


    progress.style.animation =
        "none";


    void progress.offsetWidth;


    progress.style.animation =
        "progress 1s linear";
}


/* ============================================
   LETTER
============================================ */

function showLetter() {

    countdownScreen.classList.remove(
        "active"
    );


    setTimeout(
        () => {

            letterScreen.classList.add(
                "active"
            );

        },
        700
    );
}


/* ============================================
   OPEN LETTER
============================================ */

let letterOpened = false;


openLetter.addEventListener(
    "click",
    openTheLetter
);


envelope.addEventListener(
    "click",
    openTheLetter
);


function openTheLetter() {

    if (letterOpened) return;

    letterOpened = true;


    initAudio();


    envelope.classList.add(
        "open"
    );


    openLetter.style.opacity =
        "0";


    setTimeout(
        () => {

            letterScreen.classList.remove(
                "active"
            );


            birthdayScreen.classList.add(
                "active"
            );


            startBirthday();

        },
        2200
    );
}


/* ============================================
   BIRTHDAY START
============================================ */

function startBirthday() {

    startBirthdayMusic();

    showWishes();

    showPhotos();

    createBalloons();

    createConfetti();
}


/* ============================================
   BIRTHDAY MUSIC
============================================ */

const NOTES = {

    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392,
    A4: 440,
    B4: 493.88,

    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880
};


/*
   Happy Birthday
*/

const melody = [

    ["G4", .35],
    ["G4", .25],
    ["A4", .55],
    ["G4", .55],
    ["C5", .55],
    ["B4", .9],

    ["G4", .35],
    ["G4", .25],
    ["A4", .55],
    ["G4", .55],
    ["D5", .55],
    ["C5", .9],

    ["G4", .35],
    ["G4", .25],
    ["G5", .55],
    ["E5", .55],
    ["C5", .55],
    ["B4", .55],
    ["A4", .9],

    ["F5", .35],
    ["F5", .25],
    ["E5", .55],
    ["C5", .55],
    ["D5", .55],
    ["C5", 1.1]
];


function playNote(
    note,
    duration,
    volume = .18
) {

    if (!audioContext) return;


    const now =
        audioContext.currentTime;


    const osc =
        audioContext.createOscillator();

    const gain =
        audioContext.createGain();


    osc.type =
        "triangle";


    osc.frequency.value =
        NOTES[note];


    gain.gain.setValueAtTime(
        .001,
        now
    );


    gain.gain.exponentialRampToValueAtTime(
        volume,
        now + .03
    );


    gain.gain.exponentialRampToValueAtTime(
        .001,
        now + duration
    );


    osc.connect(gain);

    gain.connect(
        masterGain
    );


    osc.start(now);

    osc.stop(
        now + duration + .05
    );
}


function playBirthdayMelody() {

    if (!musicPlaying) return;


    let time = 0;


    melody.forEach(
        ([note, duration]) => {

            setTimeout(
                () => {

                    playNote(
                        note,
                        duration,
                        .18
                    );

                },
                time * 1000
            );


            time +=
                duration + .06;
        }
    );


    musicLoop =
        setTimeout(
            playBirthdayMelody,
            time * 1000 + 400
        );
}


function startBirthdayMusic() {

    if (musicPlaying) return;


    initAudio();


    musicPlaying = true;


    playBirthdayMelody();
}


/* ============================================
   MUSIC BUTTON
============================================ */

musicButton.addEventListener(
    "click",
    () => {

        initAudio();


        if (musicPlaying) {

            musicPlaying = false;


            clearTimeout(
                musicLoop
            );


            masterGain.gain.value =
                0;


            musicButton.textContent =
                "🎵";

        }
        else {

            musicPlaying = true;


            masterGain.gain.value =
                .42;


            playBirthdayMelody();


            musicButton.textContent =
                "🔊";
        }
    }
);


/* ============================================
   WISHES
============================================ */

function showWishes() {

    const wishes =
        document.querySelectorAll(
            ".wishes p"
        );


    wishes.forEach(
        (wish, index) => {

            setTimeout(
                () => {

                    wish.classList.add(
                        "show"
                    );

                },
                900 +
                index * 850
            );
        }
    );
}


/* ============================================
   PHOTOS
============================================ */

function showPhotos() {

    const photos =
        document.querySelectorAll(
            ".photo"
        );


    photos.forEach(
        (photo, index) => {

            setTimeout(
                () => {

                    photo.classList.add(
                        "show"
                    );

                },
                1300 +
                index * 650
            );
        }
    );
}


/* ============================================
   BALLOONS
============================================ */

const colors = [

    "#ff4f81",
    "#ff70b8",
    "#8a5cff",
    "#4dd9ff",
    "#ffd166",
    "#06d6a0",
    "#ff8c42",
    "#ef476f"
];


function createBalloon() {

    const balloon =
        document.createElement(
            "div"
        );


    balloon.className =
        "balloon";


    balloon.style.setProperty(
        "--color",
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ]
    );


    balloon.style.left =
        Math.random() *
        100 +
        "vw";


    balloon.style.setProperty(
        "--sway",
        (
            Math.random() * 250 -
            125
        ) +
        "px"
    );


    balloon.style.setProperty(
        "--duration",
        (
            7 +
            Math.random() * 7
        ) +
        "s"
    );


    balloons.appendChild(
        balloon
    );


    setTimeout(
        () => {

            balloon.remove();

        },
        15000
    );
}


function createBalloons() {

    for (
        let i = 0;
        i < 30;
        i++
    ) {

        setTimeout(
            createBalloon,
            i * 120
        );
    }


    setInterval(
        createBalloon,
        700
    );
}


/* ============================================
   CONFETTI
============================================ */

function createConfettiPiece() {

    const piece =
        document.createElement(
            "div"
        );


    piece.className =
        "confetti";


    piece.style.setProperty(
        "--color",
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ]
    );


    piece.style.left =
        Math.random() *
        100 +
        "vw";


    piece.style.setProperty(
        "--move",
        (
            Math.random() * 350 -
            175
        ) +
        "px"
    );


    piece.style.setProperty(
        "--duration",
        (
            3 +
            Math.random() * 5
        ) +
        "s"
    );


    confetti.appendChild(
        piece
    );


    setTimeout(
        () => piece.remove(),
        9000
    );
}


function createConfetti() {

    for (
        let i = 0;
        i < 250;
        i++
    ) {

        setTimeout(
            createConfettiPiece,
            Math.random() * 2500
        );
    }


    setInterval(
        createConfettiPiece,
        120
    );
}