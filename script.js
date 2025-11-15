// --- Get HTML Elements ---
const playButton = document.getElementById('play-button');
const commentaryBox = document.getElementById('commentary-box');
const scoreDisplay = document.getElementById('score-display');
const timingBarContainer = document.getElementById('timing-bar-container');
const timingBarMarker = document.getElementById('timing-bar-marker');

// NEW Visual Elements
const playerBat = document.getElementById('player-bat');
const cricketBall = document.getElementById('cricket-ball');

// --- Game State Variables ---
let totalScore = 0;
let wickets = 0;
let ballNumber = 0;
let isGameOver = true;

// --- Event Listener ---
playButton.addEventListener('click', handleButtonClick);

function handleButtonClick() {
    if (isGameOver) {
        startNewOver();
    } else {
        swingBat();
    }
}

function startNewOver() {
    totalScore = 0;
    wickets = 0;
    ballNumber = 0;
    isGameOver = false;
    commentaryBox.innerHTML = '';
    addCommentary("> NEW OVER INITIATED. STAND BY...", "system-message");
    updateScoreDisplay();
    // Use a timeout to give a feeling of starting up
    setTimeout(bowlNextBall, 1000);
}

function bowlNextBall() {
    if (ballNumber >= 6 || wickets > 0) {
        endOver();
        return;
    }

    ballNumber++;
    updateScoreDisplay();
    addCommentary(`> [Ball ${ballNumber}] Kaito 'The Architect' begins his run up...`);
    
    // --- VISUAL PART: BOWL THE BALL ---
    // Reset ball and bat positions
    cricketBall.style.transition = 'all 0s'; // reset transition for instant positioning
    cricketBall.style.top = '10px';
    cricketBall.style.left = '50%';
    playerBat.classList.remove('bat-swing');
    
    // Animate the ball being bowled
    setTimeout(() => {
        cricketBall.style.transition = 'all 0.5s linear';
        cricketBall.style.top = '85%'; // Move ball towards the bat
    }, 100);

    // Start the timing challenge
    playButton.disabled = false;
    playButton.textContent = "SWING!";
    timingBarContainer.style.display = 'block';
    timingBarMarker.classList.add('timing-active');
}

function swingBat() {
    playButton.disabled = true;

    // --- VISUAL PART: SWING THE BAT ---
    playerBat.classList.add('bat-swing');

    const markerPosition = timingBarMarker.offsetLeft;
    const containerWidth = timingBarContainer.offsetWidth;
    const timingPercent = (markerPosition / containerWidth) * 100;

    timingBarMarker.classList.remove('timing-active');
    timingBarContainer.style.display = 'none';

    // Determine the outcome after a slight delay to let the animation play
    setTimeout(() => {
        if (timingPercent > 45 && timingPercent < 55) {
            totalScore += 6;
            addCommentary("!!! SONIC BOOM! PERFECT TIMING - SIX RUNS !!!", "vfx-event");
            cricketBall.style.top = '-50px'; // VISUAL: Ball flies out of the park!
            cricketBall.style.left = `${Math.random() * 100}%`;
        } else if (timingPercent > 35 && timingPercent < 65) {
            totalScore += 4;
            addCommentary("!! SOLID CONNECTION! FOUR RUNS !!", "vfx-event");
            cricketBall.style.top = '10px'; // VISUAL: Ball hit to the boundary
            cricketBall.style.left = (timingPercent < 50) ? '5%' : '95%';
        } else if (timingPercent > 20 && timingPercent < 80) {
            totalScore += 1;
            addCommentary("! Quick single taken !", "vfx-event");
            cricketBall.style.top = '50%'; // VISUAL: Ball is hit a short distance
            cricketBall.style.left = '30%';
        } else {
            wickets++;
            addCommentary("!!! CLEAN BOWLED! TIMING FAILED !!!", "vfx-event");
            cricketBall.style.top = '110%'; // VISUAL: Ball goes past the bat
        }

        updateScoreDisplay();
        
        // Prepare for the next ball or end the over
        if (wickets === 0 && ballNumber < 6) {
            setTimeout(bowlNextBall, 2000);
        } else {
            endOver();
        }
    }, 200); // 0.2-second delay
}

function endOver() {
    isGameOver = true;
    addCommentary(`>> OVER COMPLETE. FINAL SCORE: ${totalScore}/${wickets}`, "system-message");
    playButton.textContent = "START NEW OVER";
    playButton.disabled = false;
    timingBarContainer.style.display = 'none';
}

// Helper functions (no changes needed here)
function addCommentary(text, styleClass = '') { const p = document.createElement('p'); p.textContent = text; if (styleClass) p.className = styleClass; commentaryBox.appendChild(p); commentaryBox.scrollTop = commentaryBox.scrollHeight; }
function updateScoreDisplay() { scoreDisplay.textContent = `SCORE: ${totalScore} / ${wickets} | BALL: ${Math.floor(ballNumber)}.0`; }