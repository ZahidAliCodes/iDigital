const star = document.getElementById('star');

// STARTING POSITION WITH OFFSET
let mouseX = window.innerWidth / 2 + 100; // shift right by 100px
let mouseY = window.innerHeight / 2 - 0; // shift up by 50px

let starX = mouseX;
let starY = mouseY;

const cursorSpeed = 0.2;
const idleDelay = 300;
const moveOffset = 20;
const idleOffset = 40;

let idle = false;
let idleTimeout;
let isHiddenByHover = false;

function showStar() {
  if (!isHiddenByHover) {
    star.classList.remove('hidden');
  }
}

function hideStar() {
  star.classList.add('hidden');
}

function animateStar() {
  if (!star.classList.contains('hidden')) {
    const dx = mouseX - starX;
    const dy = mouseY - starY;
    const dist = Math.hypot(dx, dy);

    let offsetX = 0;
    let offsetY = 0;

    if (idle) {
      offsetX = idleOffset;
      offsetY = idleOffset;
    } else if (dist > 0) {
      offsetX = -dx / dist * moveOffset;
      offsetY = -dy / dist * moveOffset;
    }

    starX += ((mouseX + offsetX) - starX) * cursorSpeed;
    starY += ((mouseY + offsetY) - starY) * cursorSpeed;

    star.style.transform = `translate(${starX}px, ${starY}px) translate(-50%, -50%)`;
  }

  requestAnimationFrame(animateStar);
}

animateStar();

// Mouse movement
document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  showStar();

  idle = false;
  clearTimeout(idleTimeout);
  idleTimeout = setTimeout(() => {
    idle = true;
  }, idleDelay);
});

// Mobile touch movement
document.addEventListener('touchmove', e => {
  e.preventDefault(); // ⛔️ stops page scroll
  if (e.touches.length > 0) {
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
    showStar();

    idle = false;
    clearTimeout(idleTimeout);
    idleTimeout = setTimeout(() => {
      idle = true;
    }, idleDelay);
  }
}, { passive: false }); // 👈 required to use preventDefault


// Hide on mouse leave (desktop)
document.addEventListener('mouseleave', () => {
  hideStar();
  idle = false;
  clearTimeout(idleTimeout);
  isHiddenByHover = false;
});


