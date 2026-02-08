const quotes = [
    "In all the world, there is no heart for me like yours.",
    "Arshiya, you are my today and all of my tomorrows.",
    "Your smile is the only sunshine I ever need.",
    "Falling in love with you is the best thing I've ever done.",
    "Every day I find more reasons to love you."
];

const reasons = [
    "Your kindness ✨", "Your laugh 😂", "How you support me ❤️", "Your gorgeous eyes 😍"
];

const playBtn = document.getElementById('playBtn');
const audio = document.getElementById('bgMusic');

playBtn.onclick = () => {
    if (audio.paused) { audio.play(); playBtn.innerText = "⏸ Pause"; }
    else { audio.pause(); playBtn.innerText = "🎵 Play"; }
};

function spawnReason() {
    const bubble = document.createElement('div');
    bubble.className = 'love-bubble';
    bubble.innerText = "Tap for a reason...";
    bubble.style.left = Math.random() * 70 + 15 + 'vw';
    bubble.onclick = () => {
        bubble.innerText = reasons[Math.floor(Math.random() * reasons.length)];
        bubble.style.background = "#c9184a";
    };
    document.body.appendChild(bubble);
    setTimeout(() => bubble.remove(), 7000);
}
setInterval(spawnReason, 3500);

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    document.getElementById('heart-container').appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

const modal = document.getElementById("surpriseModal");
const btn = document.getElementById("surpriseBtn");
const span = document.querySelector(".close");

btn.onclick = function() {
    modal.style.display = "block";
    document.getElementById("quote-display").innerText = `"${quotes[Math.floor(Math.random() * quotes.length)]}"`;
    
    // 1. BIG INITIAL BURST
    confetti({
        particleCount: 250, // Increased from 150
        spread: 100,        // Wider spread
        origin: { y: 0.6 },
        colors: ['#ff4d6d', '#ffffff', '#d4af37', '#ffccd5']
    });

    // 2. SIDE CANNONS (Fires from left and right corners)
    var end = Date.now() + (2 * 1000); // Lasts for 2 seconds

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff4d6d', '#d4af37']
        });
        confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    shapes: ['heart'], // This adds tiny falling hearts!
    colors: ['#ff4d6d', '#ffccd5', '#ffffff']
});

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
span.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; }

// Set Video Playback Speed
window.addEventListener('load', () => {
    const vids = document.querySelectorAll('.card-video');
    vids.forEach(video => {
        video.playbackRate = 1.5; // Change this number to 2.0 for even faster
    });
});