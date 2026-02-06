/* ===============================
   TORCH FLASHLIGHT JAVASCRIPT
   (Works with dark-overlay mask)
================================ */

// elements
const body = document.body;
const overlay = document.getElementById("dark-overlay");

// mouse position (target)
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

// smooth position
let currentX = mouseX;
let currentY = mouseY;

/* ===============================
   TRACK MOUSE / TOUCH
================================ */
document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

document.addEventListener(
    "touchmove",
    (e) => {
        const t = e.touches[0];
        mouseX = t.clientX;
        mouseY = t.clientY;
    },
    { passive: true }
);

/* ===============================
   SMOOTH FOLLOW ANIMATION
================================ */
function animate() {
    currentX += (mouseX - currentX) * 0.2;
    currentY += (mouseY - currentY) * 0.2;

    overlay.style.setProperty("--x", `${currentX}px`);
    overlay.style.setProperty("--y", `${currentY}px`);

    requestAnimationFrame(animate);
}
animate();

/* ===============================
   AUTO LIGHTS OFF
================================ */
setTimeout(() => {
    body.classList.add("dark");
    body.style.cursor = "none";
}, 4000);

/* ===============================
   CLICK = TEMP LIGHT ON
================================ */
document.addEventListener("click", () => {
    if (!body.classList.contains("dark")) return;

    body.classList.remove("dark");
    body.style.cursor = "default";

    setTimeout(() => {
        body.classList.add("dark");
        body.style.cursor = "none";
    }, 2500);
});
