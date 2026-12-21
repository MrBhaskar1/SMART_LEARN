
// ===== ABC LEARNING DATA =====

const alphabet = [
    ["A", "Apple 🍎"],
    ["B", "Ball ⚽"],
    ["C", "Cat 🐱"],
    ["D", "Dog 🐶"],
    ["E", "Elephant 🐘"],
    ["F", "Fish 🐟"],
    ["G", "Grapes 🍇"],
    ["H", "Horse 🐴"],
    ["I", "Ice Cream 🍦"],
    ["J", "Juice 🧃"],
    ["K", "Kite 🪁"],
    ["L", "Lion 🦁"],
    ["M", "Mango 🥭"],
    ["N", "Nest 🪺"],
    ["O", "Orange 🍊"],
    ["P", "Parrot 🦜"],
    ["Q", "Queen 👑"],
    ["R", "Rabbit 🐰"],
    ["S", "Sun ☀️"],
    ["T", "Tiger 🐯"],
    ["U", "Umbrella ☂️"],
    ["V", "Van 🚐"],
    ["W", "Watch ⌚"],
    ["X", "Xylophone 🎵"],
    ["Y", "Yak 🦬"],
    ["Z", "Zebra 🦓"]
];

// ===== CURRENT LETTER =====

let currentIndex = 0;

// ===== SHOW LETTER =====

function showLetter() {

    const letter = alphabet[currentIndex];

    document.getElementById("letter").innerText = letter[0];

    document.getElementById("word").innerText =
        letter[0] + " for " + letter[1];

    document.getElementById("abcProgress").innerText =
        "Letter " + (currentIndex + 1) + " of 26";
}

// ===== NEXT LETTER =====

function nextLetter() {

    if (currentIndex < alphabet.length - 1) {
        currentIndex++;
        showLetter();
    } else {
        alert("Congratulations! You completed ABC! 🎉");
    }
}

// ===== PREVIOUS LETTER =====

function previousLetter() {

    if (currentIndex > 0) {
        currentIndex--;
        showLetter();
    }
}

// ===== VOICE FUNCTION =====

function speakLetter() {

    const letter = alphabet[currentIndex];

    const speech = new SpeechSynthesisUtterance(
        letter[0] + " for " + letter[1].split(" ")[0]
    );

    speech.lang = "en-US";
    speech.rate = 0.8;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

// ===== OPEN GAME =====


function openGame(gameName) {

    // Sabhi game screens ko hide karo
    document.getElementById("abcGame").style.display = "none";
    document.getElementById("numberGame").style.display = "none";
    document.getElementById("mathChallenge").style.display = "none";
    document.getElementById("puzzleGame").style.display = "none";
    document.getElementById("quizGame").style.display = "none";

    // Selected game open karo
    if (gameName === "abc") {

        document.getElementById("abcGame").style.display = "block";
        showLetter();

    }
    else if (gameName === "math") {

        document.getElementById("numberGame").style.display = "block";

    }
    else if (gameName === "challenge") {

        document.getElementById("mathChallenge").style.display = "block";

    }
    else if (gameName === "puzzle") {
        document.getElementById("puzzleGame").style.display = "block";
        loadPuzzle();
    }

    else if (gameName === "quiz") {
        document.getElementById("quizGame").style.display = "block";
    }

    // Game screen par scroll karo
    const gameIds = {
        abc: "abcGame",
        math: "numberGame",
        challenge: "mathChallenge",
        puzzle: "puzzleGame",
        quiz: "quizGame"
    };

    document.getElementById(gameIds[gameName]).scrollIntoView({
        behavior: "smooth"
    });

}


// ===== START LEARNING =====

function startLearning() {
    openGame("abc");
}

// ===== ABC QUIZ SYSTEM =====

let coins = 0;
let answered = false;

const quizPictures = [
    { name: "Apple", emoji: "🍎" },
    { name: "Ball", emoji: "⚽" },
    { name: "Cat", emoji: "🐱" },
    { name: "Dog", emoji: "🐶" },
    { name: "Elephant", emoji: "🐘" },
    { name: "Fish", emoji: "🐟" },
    { name: "Grapes", emoji: "🍇" },
    { name: "Horse", emoji: "🐴" },
    { name: "Ice Cream", emoji: "🍦" },
    { name: "Juice", emoji: "🧃" },
    { name: "Kite", emoji: "🪁" },
    { name: "Lion", emoji: "🦁" },
    { name: "Mango", emoji: "🥭" },
    { name: "Nest", emoji: "🪺" },
    { name: "Orange", emoji: "🍊" },
    { name: "Parrot", emoji: "🦜" },
    { name: "Queen", emoji: "👑" },
    { name: "Rabbit", emoji: "🐰" },
    { name: "Sun", emoji: "☀️" },
    { name: "Tiger", emoji: "🐯" },
    { name: "Umbrella", emoji: "☂️" },
    { name: "Van", emoji: "🚐" },
    { name: "Watch", emoji: "⌚" },
    { name: "Xylophone", emoji: "🎵" },
    { name: "Yak", emoji: "🦬" },
    { name: "Zebra", emoji: "🦓" }
];

// ===== CREATE QUIZ =====

function renderQuiz() {

    answered = false;

    const correct = quizPictures[currentIndex];

    document.getElementById("quizQuestion").innerText =
        "Which picture starts with " + alphabet[currentIndex][0] + "?";

    document.getElementById("quizFeedback").innerText = "";

    let options = [correct];

    while (options.length < 4) {

        let random = quizPictures[
            Math.floor(Math.random() * quizPictures.length)
        ];

        if (!options.some(item => item.name === random.name)) {
            options.push(random);
        }
    }

    options.sort(() => Math.random() - 0.5);

    const container = document.getElementById("quizOptions");

    container.innerHTML = "";

    options.forEach(item => {

        const button = document.createElement("button");

        button.className = "quiz-option";

        button.innerHTML = `
            <span>${item.emoji}</span>
            <strong>${item.name}</strong>
        `;

        button.onclick = () => checkAnswer(item.name, button);

        container.appendChild(button);
    });
}

// ===== CHECK ANSWER =====

function checkAnswer(answer, button) {

    if (answered) return;

    if (answer === quizPictures[currentIndex].name) {

        answered = true;

        coins += 10;

        document.getElementById("coinScore").innerText = coins;

        document.getElementById("quizFeedback").innerText =
            "🎉 Excellent! You earned 10 coins!";

        button.classList.add("correct-answer");

        speakLetter();

    } else {

        document.getElementById("quizFeedback").innerText =
            "❌ Try Again! Hint: " +
            alphabet[currentIndex][0] + " for " +
            alphabet[currentIndex][1];
    }
}

// ===== UPDATE LETTER =====

const originalShowLetter = showLetter;

showLetter = function () {
    originalShowLetter();
    renderQuiz();
};

// ===== NUMBER LEARNING SYSTEM =====

const numberWords = [
    "One", "Two", "Three", "Four", "Five",
    "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen",
    "Fifteen", "Sixteen", "Seventeen", "Eighteen",
    "Nineteen", "Twenty"
];

let numberIndex = 0;

// SHOW NUMBER

function showNumber() {

    document.getElementById("numberDisplay").innerText =
        numberIndex + 1;

    document.getElementById("numberWord").innerText =
        numberWords[numberIndex];

    document.getElementById("numberHint").innerText =
        "Count and Learn! 🎉";

    document.getElementById("numberProgress").innerText =
        "Number " + (numberIndex + 1) + " of 20";
}

// NEXT NUMBER

function nextNumber() {

    if (numberIndex < 19) {
        numberIndex++;
        showNumber();
    } else {
        alert("Amazing! You completed Numbers 1 to 20! 🏆");
    }
}

// PREVIOUS NUMBER

function previousNumber() {

    if (numberIndex > 0) {
        numberIndex--;
        showNumber();
    }
}

// NUMBER VOICE

function speakNumber() {

    const speech = new SpeechSynthesisUtterance(
        numberWords[numberIndex]
    );

    speech.lang = "en-US";
    speech.rate = 0.8;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

// OPEN MATH GAME

const previousOpenGame = openGame;

openGame = function (gameName) {

    if (gameName === "math") {

        document.getElementById("numberGame").style.display = "block";

        document.getElementById("numberGame").scrollIntoView({
            behavior: "smooth"
        });

        showNumber();

    } else {

        previousOpenGame(gameName);

    }
};

// ===== MATH CHALLENGE GAME =====

let mathScore = 0;
let mathCoins = 0;
let mathTime = 30;
let mathTimerInterval;
let correctMathAnswer = 0;

function startMath(level) {

    clearInterval(mathTimerInterval);

    mathScore = 0;
    mathTime = 30;

    document.getElementById("mathScore").innerText = mathScore;
    document.getElementById("mathTimer").innerText = mathTime;

    document.getElementById("mathPlayArea").style.display = "block";
    document.getElementById("mathQuestion").style.display = "block";
    document.getElementById("mathOptions").style.display = "grid";
    document.getElementById("mathFeedback").innerText = "";

    generateMathQuestion(level);

    mathTimerInterval = setInterval(function () {

        mathTime--;

        document.getElementById("mathTimer").innerText = mathTime;

        if (mathTime <= 0) {
            clearInterval(mathTimerInterval);
            document.getElementById("mathFeedback").innerText =
                "⏰ Time Up! Final Score: " + mathScore;
            document.getElementById("mathQuestion").style.display = "none";
            document.getElementById("mathOptions").style.display = "none";
        }

    }, 1000);
}


function generateMathQuestion(level) {

    let a, b, operator;

    // EASY LEVEL
    if (level === "easy") {
        a = Math.floor(Math.random() * 10) + 1;
        b = Math.floor(Math.random() * 10) + 1;

        operator = Math.random() < 0.5 ? "+" : "-";
    }

    // MEDIUM LEVEL
    else if (level === "medium") {
        a = Math.floor(Math.random() * 20) + 1;
        b = Math.floor(Math.random() * 12) + 1;

        let operators = ["+", "-", "×"];
        operator = operators[Math.floor(Math.random() * 3)];
    }

    // HARD LEVEL
    else if (level === "hard") {

        let operators = ["+", "-", "×", "÷"];
        operator = operators[Math.floor(Math.random() * 4)];

        if (operator === "÷") {
            b = Math.floor(Math.random() * 10) + 1;
            correctMathAnswer = Math.floor(Math.random() * 10) + 1;
            a = b * correctMathAnswer;
        } else {
            a = Math.floor(Math.random() * 50) + 1;
            b = Math.floor(Math.random() * 20) + 1;
        }
    }

    if (operator === "-" && b > a) {
        [a, b] = [b, a];
    }

    if (operator === "+") correctMathAnswer = a + b;
    if (operator === "-") correctMathAnswer = a - b;
    if (operator === "×") correctMathAnswer = a * b;
    if (operator === "÷") correctMathAnswer = a / b;

    document.getElementById("mathQuestion").innerText =
        a + " " + operator + " " + b + " = ?";

    let answers = new Set([correctMathAnswer]);

    while (answers.size < 4) {
        let wrong = correctMathAnswer +
            Math.floor(Math.random() * 11) - 5;

        if (wrong >= 0 && wrong !== correctMathAnswer) {
            answers.add(wrong);
        }
    }

    let options = [...answers].sort(() => Math.random() - 0.5);

    document.getElementById("mathOptions").innerHTML =
        options.map(answer =>
            `<button onclick="checkMathAnswer(${answer}, '${level}')">
                ${answer}
            </button>`
        ).join("");
}

function checkMathAnswer(answer, level) {
    if (mathTime <= 0) return;

    if (answer === correctMathAnswer) {
        mathScore += 10;
        mathCoins += 5;

        document.getElementById("mathFeedback").innerText =
            "🎉 Correct Answer! +10 Score, +5 Coins";
    } else {
        document.getElementById("mathFeedback").innerText =
            "❌ Wrong Answer! Correct Answer: " + correctMathAnswer;
    }

    document.getElementById("mathScore").innerText = mathScore;
    document.getElementById("mathCoins").innerText = mathCoins;

    generateMathQuestion(level);
}

// ===== BRAIN PUZZLE GAME =====

let puzzleScore = 0;
let puzzleIndex = 0;
let currentPuzzleSet = 1;

/* const puzzleQuestions = [
    {
        question: "Which animal is known as the King of Jungle?",
        options: ["Tiger", "Lion", "Elephant", "Bear"],
        answer: "Lion"
    },
    {
        question: "How many days are there in a week?",
        options: ["5", "6", "7", "8"],
        answer: "7"
    },
    {
        question: "What comes after 10?",
        options: ["9", "11", "12", "13"],
        answer: "11"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    }
];*/


function loadPuzzle() {
    const currentSetQuestions = brainQuestions.filter(
        q => q.set === currentPuzzleSet
    );

    console.log("Current Set:", currentPuzzleSet);
    console.log("Current Set Length:", currentSetQuestions.length);

    let q = currentSetQuestions[puzzleIndex];

    if (!q) return;

    document.getElementById("puzzleQuestion").innerText = q.question;
    document.getElementById("puzzleFeedback").innerText = "";

    let container = document.getElementById("puzzleOptions");
    container.innerHTML = "";

    q.options.forEach(option => {
        let button = document.createElement("button");
        button.innerText = option;

        button.onclick = function () {
            checkPuzzleAnswer(option, button);
        };

        container.appendChild(button);
    });
}

function checkPuzzleAnswer(answer, button) {
    const currentSetQuestions = brainQuestions.filter(q => q.set === currentPuzzleSet);
    const correct = currentSetQuestions[puzzleIndex].answer;

    if (document.querySelector("#puzzleOptions button:disabled")) {
        return;
    }

    if (answer === correct) {
        puzzleScore += 10;

        addCoins(5);

        document.getElementById("puzzleFeedback").innerText =
            "🎉 Correct! +10 Points 🪙 +5 Coins";

    } else {
        document.getElementById("puzzleFeedback").innerText =
            "❌ Wrong! Correct Answer: " + correct;
    }

    document.getElementById("puzzleScore").innerText = puzzleScore;

    document.querySelectorAll("#puzzleOptions button").forEach(btn => {
        btn.disabled = true;
    });
}



function nextPuzzle() {
    const currentSetQuestions = brainQuestions.filter(
        q => q.set === currentPuzzleSet
    );

    puzzleIndex++;

    if (puzzleIndex >= currentSetQuestions.length) {

        completePuzzleSet(currentPuzzleSet, puzzleScore);

        const earnedCoins = (puzzleScore / 10) * 5;

        document.getElementById("puzzleQuestion").innerText = "";
        document.getElementById("puzzleOptions").innerHTML = "";
        document.getElementById("puzzleFeedback").innerText = "";

        document.getElementById("nextPuzzleButton").style.display = "none";

        document.getElementById("treasureReward").style.display = "block";

        document.getElementById("rewardCoins").innerText =
            "+" + earnedCoins + " Coins";

        document.getElementById("treasureMessage").innerText = "";

        return;
    }

    loadPuzzle();
}


// OPEN TREASURE CHEST
function openTreasureChest() {

    document.querySelector(".treasure-icon").innerText = "🏆";

    document.getElementById("treasureMessage").innerText =
        "🎉 Amazing! You are a SMART LEARN Champion!";

}

// ===== QUIZ BATTLE ARENA =====

let battleMode = "";
let battleScore = 0;
let battleIndex = 0;
let battleTime = 30;
let battleTimerInterval;

const battleQuestions = [
    {
        question: "भारत की राजधानी क्या है?",
        options: ["Mumbai", "Delhi", "Patna", "Kolkata"],
        answer: "Delhi"
    },
    {
        question: "एक सप्ताह में कितने दिन होते हैं?",
        options: ["5", "6", "7", "8"],
        answer: "7"
    },
    {
        question: "सूर्य किस दिशा से निकलता है?",
        options: ["West", "North", "South", "East"],
        answer: "East"
    },
    {
        question: "5 × 4 कितना होता है?",
        options: ["15", "20", "25", "30"],
        answer: "20"
    },
    {
        question: "लाल ग्रह किसे कहा जाता है?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    }
];

function startBattle(mode) {

    battleMode = mode;

    if (mode !== "single") {
        alert("This mode is coming soon!");
        return;
    }

    clearInterval(battleTimerInterval);

    battleScore = 0;
    battleIndex = 0;
    battleTime = 30;

    document.getElementById("battle-modes").style.display = "none";
    document.getElementById("battlePlayArea").style.display = "block";

    document.getElementById("battleScore").innerText = battleScore;
    document.getElementById("battleTimer").innerText = battleTime;

    loadBattleQuestion();

    battleTimerInterval = setInterval(function () {
        battleTime--;

        document.getElementById("battleTimer").innerText = battleTime;

        if (battleTime <= 0) {
            clearInterval(battleTimerInterval);
            document.getElementById("battleFeedback").innerText =
                "⏰ Time Up! Final Score: " + battleScore;
            document.getElementById("battleOptions").innerHTML = "";
        }
    }, 1000);
}

function loadBattleQuestion() {

    if (battleIndex >= battleQuestions.length) {
        clearInterval(battleTimerInterval);
        document.getElementById("battleQuestion").innerText = "Quiz Completed!";
        document.getElementById("battleOptions").innerHTML = "";
        document.getElementById("battleFeedback").innerText =
            "🏆 Final Score: " + battleScore;
        return;
    }

    let q = battleQuestions[battleIndex];

    document.getElementById("battleQuestion").innerText = q.question;
    document.getElementById("battleFeedback").innerText = "";

    let container = document.getElementById("battleOptions");
    container.innerHTML = "";

    q.options.forEach(function (option) {
        let button = document.createElement("button");
        button.innerText = option;

        button.onclick = function () {
            checkBattleAnswer(option, button);
        };

        container.appendChild(button);
    });
}

function checkBattleAnswer(answer, button) {

    if (battleTime <= 0) return;

    document.querySelectorAll("#battleOptions button").forEach(btn => {
        btn.disabled = true;
    });

    let correct = battleQuestions[battleIndex].answer;

    if (answer === correct) {
        battleScore += 10;
        document.getElementById("battleFeedback").innerText =
            "🎉 Correct! +10 Points";
    } else {
        document.getElementById("battleFeedback").innerText =
            "❌ Wrong! Correct Answer: " + correct;
    }

    document.getElementById("battleScore").innerText = battleScore;
}

function nextBattleQuestion() {
    if (battleTime <= 0) return;

    battleIndex++;
    loadBattleQuestion();
}
console.log(
    "Set 1 Questions:",
    brainQuestions.filter(q => q.set === 1).length
);

// ===== BRAIN PUZZLE ADVENTURE SYSTEM =====

// OPEN WORLD AND SHOW AVAILABLE SETS
function openPuzzleWorld(startSet, endSet) {

    const map = document.getElementById("adventureMap");
    const selection = document.getElementById("puzzleSetSelection");
    const playArea = document.getElementById("puzzlePlayArea");

    map.style.display = "none";
    playArea.style.display = "none";
    selection.style.display = "block";

    const worldNames = {
        1: "🌳 Jungle World",
        11: "🌊 Ocean World",
        21: "🚀 Space World",
        31: "🏰 Magic Kingdom",
        41: "🦖 Dinosaur Land"
    };

    document.getElementById("selectedWorldTitle").innerText =
        worldNames[startSet] + " - Choose Your Mission";

    const container = document.getElementById("puzzleSetCards");
    container.innerHTML = "";

    for (let setNo = startSet; setNo <= endSet; setNo++) {

        const questions = brainQuestions.filter(q => q.set === setNo);

        if (questions.length === 0) continue;

        const card = document.createElement("button");
        card.className = "puzzle-set-card";

        const isCompleted = puzzleProgress.completedSets.includes(setNo);
        const bestScore = puzzleProgress.bestScores[setNo] || 0;

        card.innerHTML = `
    ${isCompleted ? "🏆" : "🎁"} Set ${setNo}
    <br>
    <small>${questions.length} Questions</small>
    <br>
    <small>${isCompleted ? "✅ Completed" : "🌟 Not Completed"}</small>
    <br>
    <small>⭐ Best Score: ${bestScore}</small>
`;


        card.onclick = function () {
            startPuzzleSet(setNo);
        };

        container.appendChild(card);
    }

    if (container.innerHTML === "") {
        container.innerText = "🚧 Missions coming soon!";
    }
}


// START SELECTED SET
function startPuzzleSet(setNo) {

    currentPuzzleSet = setNo;
    puzzleIndex = 0;
    puzzleScore = 0;

    document.getElementById("puzzleScore").innerText = puzzleScore;

    document.getElementById("adventureMap").style.display = "none";
    document.getElementById("puzzleSetSelection").style.display = "none";
    document.getElementById("puzzlePlayArea").style.display = "block";

    loadPuzzle();
}


// BACK TO WORLD MAP
function backToAdventureMap() {

    document.getElementById("adventureMap").style.display = "block";
    document.getElementById("puzzleSetSelection").style.display = "none";
    document.getElementById("puzzlePlayArea").style.display = "none";
}


// BACK TO SET SELECTION
function backToSetSelection() {

    document.getElementById("adventureMap").style.display = "none";
    document.getElementById("puzzleSetSelection").style.display = "block";
    document.getElementById("puzzlePlayArea").style.display = "none";
}

let puzzleProgress = JSON.parse(
    localStorage.getItem("smartLearnPuzzleProgress")
) || {
    completedSets: [],
    bestScores: {}
};

function savePuzzleProgress() {
    localStorage.setItem(
        "smartLearnPuzzleProgress",
        JSON.stringify(puzzleProgress)
    );
}

function completePuzzleSet(setNo, score) {

    if (!puzzleProgress.completedSets.includes(setNo)) {
        puzzleProgress.completedSets.push(setNo);
    }

    const oldBestScore = puzzleProgress.bestScores[setNo] || 0;

    if (score > oldBestScore) {
        puzzleProgress.bestScores[setNo] = score;
    }

    savePuzzleProgress();
}

/* ===== TOTAL COIN SYSTEM ===== */

let totalCoins = Number(
    localStorage.getItem("smartLearnTotalCoins")
) || 0;

function updateCoinDisplay() {
    const coinElement = document.getElementById("totalCoins");

    if (coinElement) {
        coinElement.innerText = totalCoins;
    }
}

function addCoins(amount) {
    totalCoins += amount;

    localStorage.setItem(
        "smartLearnTotalCoins",
        totalCoins
    );

    updateCoinDisplay();
}

document.addEventListener("DOMContentLoaded", updateCoinDisplay);
