const video = document.getElementById("bgVideo");
const source = video.querySelector("source");
const buttons = document.querySelectorAll(".hero-btn");

const defaultSrc = "assets/default.mp4";

const videoIndices = new Map();

buttons.forEach((btn) => {
    videoIndices.set(btn, 0);

    // Desktop hover
    btn.addEventListener("mouseenter", () => {
        if (!isMobile()) switchVideo(btn);
    });

    btn.addEventListener("focus", () => {
        if (!isMobile()) switchVideo(btn);
    });

    // Click
    btn.addEventListener("click", () => {
        const link = btn.getAttribute("data-link") || "#";

        if (isMobile()) {
            // Mobile: open link immediately
            window.open(link, "_blank");
        } else {
            // Desktop: open link and switch video (if hover didn't do it)
            window.open(link, "_blank");
        }
    });
});

document.querySelector(".hero-buttons").addEventListener("mouseleave", switchToDefault);

function switchVideo(btn) {
    const videos = btn.getAttribute("data-videos")
        ? btn.getAttribute("data-videos").split(",")
        : [btn.getAttribute("data-video")];

    let index = videoIndices.get(btn) || 0;
    const newSrc = videos[index].trim();

    if (video.currentSrc.includes(newSrc)) return;

    gsap.to(video, { opacity: 0.3, duration: 0.5 });

    video.pause();
    source.src = newSrc;
    video.load();

    video.oncanplay = () => {
        video.play().catch((err) => console.log("Play interrupted:", err));
        gsap.to(video, { opacity: 1, duration: 0.5 });
    };

    index = (index + 1) % videos.length;
    videoIndices.set(btn, index);
}

function switchToDefault() {
    if (video.currentSrc.includes(defaultSrc)) return;

    gsap.to(video, { opacity: 0.3, duration: 0.5 });

    video.pause();
    source.src = defaultSrc;
    video.load();

    video.oncanplay = () => {
        video.play().catch((err) => console.log("Play interrupted:", err));
        gsap.to(video, { opacity: 1, duration: 0.5 });
    };
}

function isMobile() {
    return window.innerWidth <= 768;
}


const menuBars = document.getElementById("menuBars");
const fullMenu = document.getElementById("fullMenu");
const closeMenu = document.getElementById("closeMenu");

menuBars.onclick = () => openMenu();
closeMenu.onclick = () => closeFullMenu();

function openMenu() {
    fullMenu.classList.add("active");
    gsap.to(fullMenu, { opacity: 1, duration: 0.5, ease: "power2.out" });
    document.body.classList.add("menu-open");
}

function closeFullMenu() {
    gsap.to(fullMenu, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
            fullMenu.classList.remove("active");
            document.body.classList.remove("menu-open");
        },
    });
}

document.addEventListener("keydown", (e) => {
    if (fullMenu.classList.contains("active") && (e.key === "Escape" || e.key === "Esc")) {
        closeFullMenu();
    }
});

const track = document.querySelector(".footer-track");
let posX = window.innerWidth / 2; // start at right edge + a bit

const scrollSpeed = 0.5;

function animateScroll() {
    posX -= scrollSpeed;

    // Reset when the whole track has moved halfway across the viewport
    if (posX <= -track.scrollWidth / 2) {
        posX = window.innerWidth / 2;
    }

    track.style.transform = `translateX(${posX}px)`;
    requestAnimationFrame(animateScroll);
}

animateScroll();
