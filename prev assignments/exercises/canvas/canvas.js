function drawTrapezoid() {
    const trapezoid = document.getElementById("trapezoid");
    document.body.appendChild(trapezoid);
    const trapezoidCxt = trapezoid.getContext("2d");

    trapezoidCxt.beginPath();
    trapezoidCxt.moveTo(75, 25);
    trapezoidCxt.lineTo(225, 25);
    trapezoidCxt.lineTo(250, 100);
    trapezoidCxt.lineTo(50, 100);
    trapezoidCxt.fill();
};

function drawDiamond() {
    const diamond = document.getElementById("diamond");
    document.body.appendChild(diamond);
    const diamondCxt = diamond.getContext("2d");

    diamondCxt.rotate((45 * Math.PI) / 180);
    diamondCxt.fillStyle = "red";
    diamondCxt.fillRect(100, 0, 100, 100);
    diamondCxt.setTransform(1, 0, 0, 1, 0, 0)
};

function drawZigZag() {
    const zigzag = document.getElementById("zigzag");
    document.body.appendChild(zigzag);
    const zigzagCxt = zigzag.getContext("2d");

    zigzagCxt.strokeStyle = "purple";
    zigzagCxt.lineWidth = 5;

    zigzagCxt.lineJoin = "miter";
    zigzagCxt.beginPath();
    zigzagCxt.moveTo(100, 100);
    zigzagCxt.lineTo(300, 110);
    zigzagCxt.lineTo(100, 150);
    zigzagCxt.stroke();
};

function drawSpiral() {
    const spiral = document.getElementById("spiral");
    document.body.appendChild(spiral);
    const spiralCxt = spiral.getContext("2d");

    spiralCxt = "black";
}


window.onload = drawTrapezoid();
window.onload = drawDiamond();
window.onload = drawZigZag();