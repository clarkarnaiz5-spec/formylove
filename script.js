let fontSize = 40; // Start with large letters
const minSize = 8; // Smallest size (portrait becomes visible)
const maxSize = 40;

const text = document.getElementById("text");
const music = document.getElementById("bgMusic");

let musicStarted = false;

// Keep track of the viewport size ourselves instead of trusting CSS
function syncBackground() {
    const w = window.innerWidth;
    const h = window.innerHeight;

    text.style.backgroundSize = w + "px " + h + "px";
    text.style.backgroundPosition = "center " + window.scrollY + "px";
}

function updateText() {
    text.style.fontSize = fontSize + "px";
    text.style.lineHeight = fontSize + "px";

    requestAnimationFrame(syncBackground);
}

function zoomIn() {
    if (fontSize < maxSize) {
        fontSize += 4;
        updateText();
    }
}

function zoomOut() {

    // Play the music only on the first Zoom Out click
    if (!musicStarted) {
        music.play().catch(err => {
            console.log("Music couldn't play:", err);
        });
        musicStarted = true;
    }

    if (fontSize > minSize) {
        fontSize -= 4;
        updateText();
    }
}

window.addEventListener("scroll", syncBackground, { passive: true });
window.addEventListener("resize", syncBackground);
window.addEventListener("orientationchange", syncBackground);

// Show large text and correctly-sized image when the page opens
window.addEventListener("load", () => {
    updateText();
    syncBackground();
});