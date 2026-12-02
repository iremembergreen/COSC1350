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

// ----- variables -----

let xPos = canvas.width / 2;
let yPos = canvas.height / 2;

/* score */

let score = 0;
let life = 3;

/* ball */
let ballRadius = 15;
let xMoveDist = 3;
let yMoveDist = 3;

/* paddle */
let paddleHeight = 15;
let paddleWidth = 100;
let xPaddle = (canvas.width - paddleWidth) / 2;

let moveRight = false;
let moveLeft = false;

/* bricks */
let brickRow = 6;
let brickCol = 4;
let brickWidth = 90;
let brickHeight = 25;
let brickPadding = 10;
let brickTopOffset = 40;
let brickLeftOffset = 5;

let bricks = []; 
for (let col = 0; col < brickCol; col++) {
    bricks[col] = []; 
    for (let row = 0; row < brickRow; row++) {
        bricks[col][row] = {
            xPos: 0,
            yPos: 0,
            status: 1
        };
    };
};

// ----- render -----

/* ball */
function ballRender() {
  ctx.beginPath();
  ctx.arc(xPos, yPos, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#1A1110"
  ctx.fill();
  ctx.closePath();
};

/* paddle */
function drawPaddle() {
  ctx.beginPath();
  ctx.rect(xPaddle, canvas.height-paddleHeight, paddleWidth, paddleHeight);
  ctx.fillStyle = "#8B8589";
  ctx.fill();
  ctx.closePath();
};

/* bricks */
function drawBricks() {
for (let col = 0; col < brickCol; col++) {
    for (let row = 0; row < brickRow; row++) {
        if (bricks[col][row].status == 1) {
            let xBrick = row * (brickWidth + brickPadding) + brickLeftOffset;
            let yBrick = col * (brickHeight + brickPadding) + brickTopOffset;
            bricks[col][row].xPos = xBrick;
            bricks[col][row].yPos = yBrick;
            ctx.beginPath();
            ctx.rect(xBrick, yBrick, brickWidth, brickHeight);
            ctx.fillStyle = "#81D8D0";
            ctx.fill();
            ctx.closePath;
        };
    };
};
};

function drawScore() {
  ctx.font = "20px Cambria";
  ctx.fillStyle = "#50C878";
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.fillText(`Points: ${score}`, 5, 5);
};

function drawLives() {
  ctx.font = "20px Cambria";
  ctx.fillStyle = "#DE3163";
  ctx.fillText(`Lives: ${life}`, 535, 5)
}

// ----- movement -----

/* ball */
function drawBall() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ballRender();

  xPos += xMoveDist;
  yPos += yMoveDist;

if (xPos + xMoveDist > canvas.width - ballRadius || xPos + xMoveDist < ballRadius) {
    xMoveDist *= -1;
    return ballRender;
  }; 

  if (yPos + yMoveDist < ballRadius) {
    yMoveDist *= 1;
  };
};

/* paddle */
document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);

function mouseMoveHandler(e) {
    let relX = e.clientX - canvas.offsetLeft;
    if (relX > 0 && relX < canvas.width) {
        xPaddle = relX - paddleWidth / 2;
    };
}

function keyDownHandler(e) {
    if (e.keycode == 39) {
        moveRight = false;
    } else if (e.keycode == 37) {
        moveLeft = false
    };
};

function keyUpHandler(e) {
    if (e.keycode == 39) {
        moveRight = false;
    } else if (e.keycode == 37) {
        moveLeft = false;
    };
};

/* collision */
function bounceBall() {
    for (let col = 0; col < brickCol; col++) {
        for (let row = 0; row < brickRow; row++) {
            let hittingMe = bricks[col][row];
            if (hittingMe.status == 1) {
                if (
                    xPos > hittingMe.xPos &&
                    xPos < hittingMe.xPos + brickWidth &&
                    yPos > hittingMe.yPos &&
                    yPos < hittingMe.yPos + brickHeight
                )
            { 
            /* win */
            yMoveDist = -yMoveDist;
            hittingMe.status = 0;
            score++;
            if (score == brickRow * brickCol) {
                alert("Yeah. Good job, kid.");
                document.location.reload();
            }
            }
        };
    };
};
};

// ----- running -----

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBall();
    drawPaddle();
    drawBricks();
    bounceBall();
    drawScore();
    drawLives();

    /*loss*/
    if (xPos + xMoveDist > canvas.width - ballRadius || xPos + xMoveDist < ballRadius) {
        xMoveDist = -xMoveDist;
    } if (yPos + yMoveDist < ballRadius) {
        yMoveDist = -yMoveDist;
    } else if (yPos + yMoveDist > canvas.height - ballRadius) {
        if (xPos > xPaddle && xPos < xPaddle + paddleWidth) {
            yMoveDist = -yMoveDist;
        } else {
            life--;
            if(!life) {
                alert("I thought I had a guy, but I don't.");
                document.location.reload();
            } else {
                xPos = canvas.width / 2;
                yPos = canvas.height - 50;
                xMoveDist = 3;
                yMoveDist = -3;
                xPaddle = (canvas.width - paddleWidth) / 2;
            };
        };
    };

    if (moveRight && xPaddle < canvas.width - paddleWidth) {
        xPaddle += 3;
    } else if (moveLeft && xPaddle > 0) {
        xPaddle -= 3;
    };
};

xPos += xMoveDist;
yPos += yMoveDist;

const refreshRate = 5;
const intervalID = setInterval(draw, refreshRate);