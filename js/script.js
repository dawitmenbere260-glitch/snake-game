const canvas = document.querySelector(".canvas");
const ctx = canvas.getContext("2d");

const scale = 20;
const rows = canvas.height / scale;
const columns = canvas.width / scale;

let score = 0;

// snake start
let snake = [];
snake[0] = {
  x: Math.floor(Math.random() * columns) * scale,
  y: Math.floor(Math.random() * rows) * scale,
};

// food
let food = {
  x: Math.floor(Math.random() * columns) * scale,
  y: Math.floor(Math.random() * rows) * scale,
};

let d = "up";

document.addEventListener("keydown", direction);

function direction(event) {
  let key = event.keyCode;

  if (key === 37 && d !== "right") d = "left";
  else if (key === 38 && d !== "down") d = "up";
  else if (key === 39 && d !== "left") d = "right";
  else if (key === 40 && d !== "up") d = "down";
}

let playgame = setInterval(draw, 120);

// 🔴 check collision with body
function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x === array[i].x && head.y === array[i].y) {
      return true;
    }
  }
  return false;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // draw snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "#fff";
    ctx.strokeStyle = "red";
    ctx.fillRect(snake[i].x, snake[i].y, scale, scale);
    ctx.strokeRect(snake[i].x, snake[i].y, scale, scale);
  }

  // draw food
  ctx.fillStyle = "#ff0";
  ctx.strokeStyle = "green";
  ctx.fillRect(food.x, food.y, scale, scale);
  ctx.strokeRect(food.x, food.y, scale, scale);

  // current head
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  // movement
  if (d === "left") snakeX -= scale;
  if (d === "up") snakeY -= scale;
  if (d === "right") snakeX += scale;
  if (d === "down") snakeY += scale;

  // wall wrap
  if (snakeX >= canvas.width) snakeX = 0;
  if (snakeY >= canvas.height) snakeY = 0;
  if (snakeX < 0) snakeX = canvas.width - scale;
  if (snakeY < 0) snakeY = canvas.height - scale;

  let newHead = { x: snakeX, y: snakeY };

  // 🔴 GAME OVER (self collision)
  if (collision(newHead, snake)) {
    clearInterval(playgame);
    alert("Game Over! Your Score: " + score);
    return;
  }

  // eat food
  if (snakeX === food.x && snakeY === food.y) {
    score++; // ✅ increase score

    food = {
      x: Math.floor(Math.random() * columns) * scale,
      y: Math.floor(Math.random() * rows) * scale,
    };
  } else {
    snake.pop();
  }

  snake.unshift(newHead);

  // ✅ draw score text
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 25);
}
