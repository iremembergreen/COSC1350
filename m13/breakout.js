/* ..:: B R E A K O U T   G A M E ::..
 *
 * breakout.js
 * Author: Blair
 * Date: 11/11/26
 * Project for COSC 1350
 *
 */

// ----- global -----

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// ----- set variables -----

/* ball */
let ballRadius = 15, xPos = canvas.width / 2, yPos = canvas.height / 2;
let xMoveDist = 3, yMoveDist = 3;
let xPadDist = 3, yPadDist = 3;

/* paddle */
let paddleHeight = 15;
let paddleWidth = 100;
let Xpaddle = (canvas.width - paddleWidth) / 2;

// ----- render & animate -----

/* ball display */
function ballRender() {
  ctx.beginPath();
  ctx.arc(xPos, yPos, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#1A1110"
  ctx.fill();
  ctx.closePath();
}

/* ball animation */
function drawBall() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ballRender();

  xPos += xMoveDist;
  yPos += yMoveDist;

if (xPos + xMoveDist > canvas.width - ballRadius || xPos + xMoveDist < ballRadius) {
    xMoveDist *= -1;
    return ballRender;
  }; if (yPos + yMoveDist > canvas.height - ballRadius || yPos + yMoveDist < ballRadius) {
    yMoveDist *= -1;
    return ballRender;
  };
};

/* paddle display */
function drawPaddle() {
  ctx.beginPath();
  ctx.rect(Xpaddle, canvas.height-paddleHeight, paddleWidth, paddleHeight);
  ctx.fillStyle = "#8B8589";
  ctx.fill();
  ctx.closePath();
};

/* paddle movement */
let moveLeft = false;
let moveRight = false;

document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);

function mouseMoveHandler(e) {
  let relX = e.clientX - canvas.offsetLeft;
  if (relX > 0 && relX < canvas.width) {
    Xpaddle = relX - paddleWidth / 2;
  };
};

function keyDownHandler(e) {
  if (e.keyCode == 39) {
    moveRight = true;
  } else if (e.keyCode == 37) {
    moveLeft = true
  };
};

function keyUpHandler(e) {
  if (e.keyCode == 39) {
    moveRight = false;
  } else if (e.keyCode == 37) {
    moveLeft = false;
  };
};

// ----- running -----

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBall();
  drawPaddle();

  if (moveRight && Xpaddle < canvas.width - paddleWidth) {
    Xpaddle -= 7;
  } else if (moveLeft && Xpaddle > 0) {
    xPaddle -= 7;
  }
};

const refreshRate = 5;
const intervalID = setInterval(draw, refreshRate);