const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
const totalBoxes = canvas.width / box;

let snake;
let food;
let direction;
let score;
let gameRunning;
let gameLoop;

const scoreElement = document.getElementById("score");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");

function startGame() {
    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";
    score = 0;
    gameRunning = true;

    scoreElement.textContent = score;
    message.textContent = "Use arrow keys to move!";
    
    createFood();
    drawGame();

    clearInterval(gameLoop);
    gameLoop = setInterval(updateGame, 120);
}

function createFood() {
    food = {
        x: Math.floor(Math.random() * totalBoxes) * box,
        y: Math.floor(Math.random() * totalBoxes) * box
    };

    // Keep food outside the snake
    while (snake.some(segment => segment.x === food.x && segment.y === food.y)) {
        food.x = Math.floor(Math.random() * totalBoxes) * box;
        food.y = Math.floor(Math.random() * totalBoxes) * box;
    }
}

function drawGame() {
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? "#16a34a" : "#22c55e";
        ctx.fillRect(segment.x, segment.y, box - 2, box - 2);
    });

    // Draw food
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(food.x, food.y, box - 2, box - 2);
}

function updateGame() {
    if (!gameRunning) return;

    const head = { ...snake[0] };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    // Wall collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width ||
        head.y >= canvas.height
    ) {
        endGame();
        return;
    }

    const eatingFood = head.x === food.x && head.y === food.y;

    // Snake collision
    const collisionBody = eatingFood ? snake : snake.slice(0, -1);

    if (collisionBody.some(segment => segment.x === head.x && segment.y === head.y)) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eatingFood) {
        score++;
        scoreElement.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    drawGame();
}

function endGame() {
    gameRunning = false;
    clearInterval(gameLoop);
    message.textContent = "Game Over! Your score: " + score;
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
        event.preventDefault();
    }

    if (!gameRunning) return;

    if (key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    } 
    else if (key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    } 
    else if (key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    } 
    else if (key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }
});

restartBtn.addEventListener("click", startGame);

startGame();