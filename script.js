const canvas = document.getElementById("my-canvas");
const ctx = canvas.getContext("2d");

let isOpen = false; // default sarado

// Function to draw envelope
function drawEnvelope(open) {
  ctx.clearRect(0, 0, canvas.width, canvas.height); // clear canvas bago mag-redraw

  // Body
  ctx.fillStyle = "#f4d7d7";
  ctx.fillRect(50, 50, 300, 120);

  ctx.strokeStyle = "#000";
  ctx.strokeRect(50, 50, 300, 120);

  // Flap
  ctx.beginPath();
  if (open) {
    // Kung open - flap pataas
    ctx.moveTo(50, 50);
    ctx.lineTo(200, 10);   // taas
    ctx.lineTo(350, 50);
  } else {
    // Kung closed - flap pababa
    ctx.moveTo(50, 50);
    ctx.lineTo(200, 120);  // baba
    ctx.lineTo(350, 50);
  }
  ctx.closePath();
  ctx.fillStyle = "#b56576";
  ctx.fill();
  ctx.stroke();
}

// Initial draw
drawEnvelope(isOpen);

// Click event para mag-toggle open/close
canvas.addEventListener("click", () => {
  isOpen = !isOpen;        // palitan state
  drawEnvelope(isOpen);    // redraw
});
