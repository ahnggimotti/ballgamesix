const ball = document.getElementById("ball");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");

let score = 0;
let time = 10;
let gameInterval;
let moveInterval;

// 공 랜덤 위치
function moveBall() {
    const maxX = gameArea.clientWidth - ball.clientWidth;
    const maxY = gameArea.clientHeight - ball.clientHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    ball.style.left = x + "px";
    ball.style.top = y + "px";
}

// 공 클릭 시 점수 증가
ball.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    moveBall();
});

// 게임 시작
startBtn.addEventListener("click", () => {
    score = 0;
    time = 10;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    ball.style.display = "block";

    moveBall();

    // 공 이동 반복
    moveInterval = setInterval(moveBall, 800);

    // 타이머
    gameInterval = setInterval(() => {
        time--;
        timeDisplay.textContent = time;

        if (time <= 0) {
            clearInterval(gameInterval);
            clearInterval(moveInterval);
            ball.style.display = "none";
            alert("게임 끝! 점수: " + score);
        }
    }, 1000);
});