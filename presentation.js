
const totalSlides = 14;
let currentSlide = 1;

const slideImage = document.getElementById("current-slide");
const slideCounter = document.getElementById("slide-counter");
const progressBar = document.getElementById("slide-progress-bar");
const thumbnails = document.getElementById("slide-thumbnails");

const presentation = document.querySelector(".presentation-container");


for (let i = 1; i <= totalSlides; i++) {
    const button = document.createElement("button");

    button.className = "slide-thumbnail";
    button.innerHTML = `
        <img src="images/presentation/${i}.jpg"
             alt="Slide ${i} thumbnail">
    `;

    button.addEventListener("click", () => {
        showSlide(i);
    });

    thumbnails.appendChild(button);
}

function showSlide(number) {
    if (number < 1 || number > totalSlides) return;

    currentSlide = number;

    slideImage.style.opacity = "0";

    setTimeout(() => {
        slideImage.src = `images/presentation/${currentSlide}.jpg`;
        slideImage.alt = `Presentation slide ${currentSlide}`;
        slideImage.style.opacity = "1";
    }, 150);

    slideCounter.textContent =
        `${String(currentSlide).padStart(2, "0")} / ${totalSlides}`;

    progressBar.style.width =
        `${(currentSlide / totalSlides) * 100}%`;

    document.querySelectorAll(".slide-thumbnail").forEach((thumb, index) => {
        thumb.classList.toggle("active", index + 1 === currentSlide);
    });

    const activeThumbnail =
        thumbnails.children[currentSlide - 1];

    activeThumbnail.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
    });
}


document.getElementById("prev-slide").addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

document.getElementById("next-slide").addEventListener("click", () => {
    showSlide(currentSlide + 1);
});


document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        showSlide(currentSlide + 1);
    }

    if (event.key === "ArrowLeft") {
        showSlide(currentSlide - 1);
    }
});


document.getElementById("fullscreen-btn").addEventListener("click", async () => {
    if (!document.fullscreenElement) {
        await presentation.requestFullscreen();
    } else {
        await document.exitFullscreen();
    }
});

showSlide(1);
