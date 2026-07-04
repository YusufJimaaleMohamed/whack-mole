let scoreH2 = document.querySelector('#score');
let timeLeftH2 = document.querySelector('#timeLeft');
let startBtn = document.querySelector('#startNewGame');
let pauseBtn = document.querySelector('#pauseGame');
let squares = document.querySelectorAll('.square');
let grid = document.querySelector('.grid');

let gameMusic = new Audio('gameMusic.mp3');
let hitMusic = new Audio('hitMusic.mp3');

let score = 0;
let timeLeft = 0;
let hitPosition = null;

let moleTimer = null;
let timeTimer = null;
let gameStarted = false;
let isPaused = false;

function clearBoard() {
    squares.forEach(square => {
        square.innerHTML = "";
        square.classList.remove('whacked');
    });
}

function showMole() {
    clearBoard();

    let randomSquare = squares[Math.floor(Math.random() * squares.length)];

    let img = document.createElement("img");
    img.src = "mole (1).png";
    img.alt = "Mole";
    img.classList.add("mole-img");

    randomSquare.appendChild(img);
    hitPosition = randomSquare.id;
}

function countDown() {
    timeLeft--;
    timeLeftH2.innerText = `Tijd over: ${timeLeft}`;

    if (timeLeft <= 0) {
        endGame();
    }
}

function startTimers() {
    moleTimer = setInterval(showMole, 750);
    timeTimer = setInterval(countDown, 1000);
}

function stopTimers() {
    clearInterval(moleTimer);
    clearInterval(timeTimer);

    moleTimer = null;
    timeTimer = null;
}

function startGame() {
    stopTimers();

    score = 0;
    timeLeft = 60;
    hitPosition = null;
    gameStarted = true;
    isPaused = false;

    scoreH2.innerText = `Score: ${score}`;
    timeLeftH2.innerText = `Tijd over: ${timeLeft}`;

    grid.style.display = 'flex';
    pauseBtn.style.display = 'inline-block';
    pauseBtn.innerText = 'Pauze';

    clearBoard();
    showMole();

    gameMusic.currentTime = 0;
    gameMusic.loop = true;
    gameMusic.play().catch(() => {});

    startTimers();
}

function endGame() {
    stopTimers();

    gameStarted = false;
    isPaused = false;
    hitPosition = null;

    clearBoard();

    gameMusic.pause();
    gameMusic.currentTime = 0;

    pauseBtn.style.display = 'none';
    pauseBtn.innerText = 'Pauze';

    timeLeftH2.innerText = 'Tijd over: 0';

    alert(`Game over! Je score is: ${score}`);
}

function pauseResumeGame() {
    if (!gameStarted) return;

    if (!isPaused) {
        stopTimers();
        gameMusic.pause();

        isPaused = true;
        pauseBtn.innerText = 'Hervatten';
    } else {
        isPaused = false;
        pauseBtn.innerText = 'Pauze';

        gameMusic.play().catch(() => {});
        startTimers();
    }
}

squares.forEach(square => {
    square.addEventListener('mousedown', () => {
        if (!gameStarted || isPaused) return;

        if (square.id === hitPosition) {
            hitMusic.currentTime = 0;
            hitMusic.play().catch(() => {});

            score++;
            scoreH2.innerText = `Score: ${score}`;

            square.innerHTML = `
                <img src="mole-whacked.png" class="mole-img" alt="Mole">
            `;

            let hammer = document.createElement('div');
            hammer.classList.add('hammer-hit');
            square.appendChild(hammer);

            square.classList.add('whacked');

            setTimeout(() => {
                hammer.remove();
                square.classList.remove('whacked');
            }, 300);

            hitPosition = null;
        }
    });
});

startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseResumeGame);