const quotes = [
    "The quick brown fox jumps over the lazy dog technology has changed daily life, connecting people across distances and enabling instant access to information. online learning, remote work, and digital communication tools have reshaped how we collaborate, study, and create. small innovations accumulate, improving efficiency and opening new opportunities for individuals and businesses alike",
    "Typing speed tests are fun and challenging  however, challenges like privacy, misinformation, and screen fatigue require thoughtful solutions. balancing convenience with wellbeing, and using technology responsibly, will help societies benefit broadly while minimizing harm over time. creative problem solving, collaboration, and continuous learning empower individuals to adapt; policymakers and educators should encourage equitable access, digital literacy, and ethical frameworks for future progress",
    "JavaScript is the language of the web connecting people across distances and enabling instant access to information. online learning, remote work, and digital communication tools have reshaped how we collaborate, study, and create. small innovations accumulate, improving efficiency and",
    
];

let currentQuote = "";
let timeLeft = 60;
let timer;
let isTyping = false;
let mistakes = 0;

const quoteElement = document.getElementById("quote");
const inputElement = document.getElementById("input");
const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");

const modal = document.getElementById("resultModal");
const finalWPM = document.getElementById("finalWPM");
const finalAccuracy = document.getElementById("finalAccuracy");
const restartBtn = document.getElementById("restartBtn");

function getRandomQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function loadQuote() {
    currentQuote = getRandomQuote();
    quoteElement.textContent = currentQuote;
}

function startTest() {
    mistakes = 0;
    timeLeft = 30; 
    isTyping = false;
    inputElement.value = "";
    inputElement.disabled = false;
    inputElement.focus();
    loadQuote();
    timeElement.textContent = timeLeft;
    wpmElement.textContent = 0;
    accuracyElement.textContent = 100;
}

function calculateWPM() {
    const totalCharsTyped = inputElement.value.length; 
    const timeSpent = 30 - timeLeft; 
    let wpm = timeSpent > 0 ? Math.round((totalCharsTyped / 5) / (timeSpent / 60)) : 0;
    wpmElement.textContent = wpm;
}

function calculateAccuracy() {
    let typedText = inputElement.value;
    let correctChars = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === currentQuote[i]) {
            correctChars++;
        } else {
            mistakes++;
        }
    }
    let accuracy = Math.max(0, Math.round((correctChars / typedText.length) * 100));
    accuracyElement.textContent = typedText.length === 0 ? 100 : accuracy;
}

function endTest() {
    clearInterval(timer);
    inputElement.disabled = true;

    finalWPM.textContent = `⌨️ WPM: ${wpmElement.textContent}`;
    finalAccuracy.textContent = `🎯 Accuracy: ${accuracyElement.textContent}%`;

    modal.style.display = "flex";
}

function startTimer() {
    if (!isTyping) {
        isTyping = true;
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                timeElement.textContent = timeLeft;
                calculateWPM();
            } else {
                endTest();
            }
        }, 1000);
    }
}

// Event listeners
startBtn.addEventListener("click", startTest);

inputElement.addEventListener("input", () => {
    startTimer();
    calculateAccuracy();

    if (inputElement.value.trim() === currentQuote) {
        loadQuote();
        inputElement.value = "";
    }
});

restartBtn.addEventListener("click", () => {
    modal.style.display = "none";
    startTest();
});
