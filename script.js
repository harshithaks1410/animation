// ================= 🎭 ELEMENTS =================
let avatar, message;

window.onload = () => {
    avatar = document.getElementById("avatar");
    message = document.getElementById("message");

    displayLeaderboard();
};

// ================= 🎮 GAME VARIABLES =================
let level = 1;
let moves = 0;
let firstCard = null;
let secondCard = null;
let lock = false;

// ================= 👄 TALKING AVATAR =================
function speak(text) {
    let speech = new SpeechSynthesisUtterance(text);

    avatar.classList.add("talking");

    speech.onend = () => {
        avatar.classList.remove("talking");
    };

    speechSynthesis.speak(speech);
}

// ================= 🎭 CHARACTER STATES =================
function setThinking() {
    message.innerText = "Watch carefully!";
    speak("Watch carefully");
}

function setHappy() {
    message.innerText = "Great job!";
    speak("Great job!");
}

function setSad() {
    message.innerText = "Try again!";
    speak("Try again");
}

// ================= 🕹 MENU =================
function startGameFromMenu() {
    document.getElementById("menuScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "block";
    startGame();
}

function showLeaderboard() {
    alert("Leaderboard is shown below 👇");
}

function exitGame() {
    alert("Thanks for playing!");
}

// ================= 🚀 START GAME =================
function startGame() {
    moves = 0;
    document.getElementById("moves").innerText = moves;

    setThinking();

    let size = level + 2;
    let icons = [];

    for (let i = 0; i < (size * size) / 2; i++) {
        icons.push(i);
        icons.push(i);
    }

    icons.sort(() => 0.5 - Math.random());

    let board = document.getElementById("gameBoard");
    board.innerHTML = "";
    board.style.gridTemplateColumns = `repeat(${size}, 80px)`;

    icons.forEach(icon => {
        let card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <div class="inner">
                <div class="front">${icon}</div>
                <div class="back">?</div>
            </div>
        `;

        card.onclick = () => flipCard(card, icon);
        board.appendChild(card);
    });

    setTimeout(showHint, 500);
}

// ================= 💡 HINT =================
function showHint() {
    let cards = document.querySelectorAll(".card");

    setThinking();

    cards.forEach(card => card.classList.add("flip"));

    setTimeout(() => {
        cards.forEach(card => card.classList.remove("flip"));
    }, 1000);
}

// ================= 🔄 FLIP =================
function flipCard(card, icon) {
    if (lock || card.classList.contains("flip")) return;

    card.classList.add("flip");

    if (!firstCard) {
        firstCard = { card, icon };
    } else {
        secondCard = { card, icon };
        lock = true;
        moves++;
        document.getElementById("moves").innerText = moves;

        if (firstCard.icon === secondCard.icon) {
            setHappy();

            card.classList.add("match");

            resetTurn();
            checkWin();
        } else {
            setSad();

            setTimeout(() => {
                firstCard.card.classList.remove("flip");
                secondCard.card.classList.remove("flip");
                resetTurn();
            }, 800);
        }
    }
}

// ================= 🔁 RESET =================
function resetTurn() {
    firstCard = null;
    secondCard = null;
    lock = false;
}

// ================= 🎆 FIREWORKS =================
function fireworks() {
    for (let i = 0; i < 20; i++) {
        let fire = document.createElement("div");
        fire.className = "firework";

        fire.style.left = Math.random() * 100 + "vw";
        fire.style.top = Math.random() * 100 + "vh";

        document.body.appendChild(fire);

        setTimeout(() => fire.remove(), 1000);
    }
}

// ================= 🏆 LEADERBOARD =================
function saveScore() {
    let name = document.getElementById("playerName")?.value || "Player";
    let score = Math.max(100 - moves, 0);

    let scores = JSON.parse(localStorage.getItem("scores")) || [];

    scores.push({ name, score });

    scores.sort((a, b) => b.score - a.score);
    scores = scores.slice(0, 5);

    localStorage.setItem("scores", JSON.stringify(scores));

    displayLeaderboard();
}

function displayLeaderboard() {
    let list = document.getElementById("leaderboard");
    if (!list) return;

    list.innerHTML = "";

    let scores = JSON.parse(localStorage.getItem("scores")) || [];

    scores.forEach(player => {
        let li = document.createElement("li");
        li.innerText = player.name + " - " + player.score;
        list.appendChild(li);
    });
}

// ================= 🏆 WIN =================
function checkWin() {
    let flipped = document.querySelectorAll(".flip");
    let total = document.querySelectorAll(".card");

    if (flipped.length === total.length) {

        setHappy();
        speak("Level completed!");

        fireworks();   // 🎆 effect
        saveScore();   // 🏆 save score

        level++;
        document.getElementById("level").innerText = level;

        setTimeout(startGame, 1200);
    }
}

// ================= 🌟 PARTICLES =================
const canvas = document.getElementById("particles");
if (canvas) {
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speed: Math.random() * 1
        });
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#00f7ff";

        particles.forEach(p => {
            p.y += p.speed;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(drawParticles);
    }

    drawParticles();
}
// 🌌 PARALLAX EFFECT
document.addEventListener("mousemove", (e) => {
    document.querySelectorAll(".layer").forEach(layer => {
        let speed = layer.getAttribute("data-speed");

        let x = (window.innerWidth - e.pageX * speed) / 100;
        let y = (window.innerHeight - e.pageY * speed) / 100;

        layer.style.transform = `translate(${x}px, ${y}px)`;
    });
});