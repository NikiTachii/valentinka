const questionScreen = document.getElementById("questionScreen");
const galleryScreen = document.getElementById("galleryScreen");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const hint = document.getElementById("hint");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const track = document.getElementById("carouselTrack");

let escapeCount = 0;
let currentIndex = 0;

const hints = [
  "Ну же, попробуй нажать 😊",
  "Она убегает? 😅",
  "Кажется, кнопка хитрит!",
  "Еще чуть-чуть...",
  "Ладно, сдаюсь 😇",
];

const moveNoButton = () => {
  escapeCount += 1;

  const buttonRect = noBtn.getBoundingClientRect();
  const padding = 16;
  const maxX = window.innerWidth - buttonRect.width - padding;
  const maxY = window.innerHeight - buttonRect.height - padding;

  const newX = Math.max(padding, Math.random() * maxX);
  const newY = Math.max(padding, Math.random() * maxY);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;

  hint.textContent = hints[Math.min(escapeCount - 1, hints.length - 1)];

  if (escapeCount >= 5) {
    showGallery();
  }
};

const showGallery = () => {
  questionScreen.classList.add("hidden");
  galleryScreen.classList.remove("hidden");
};

const showQuestion = () => {
  galleryScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");
};

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", () => {
  hint.textContent = "Ура! 💖";
  showGallery();
});

const updateCarousel = () => {
  const offset = currentIndex * -100;
  track.style.transform = `translateX(${offset}%)`;
};

const maxIndex = track.children.length - 1;

prevBtn.addEventListener("click", () => {
  currentIndex = currentIndex === 0 ? maxIndex : currentIndex - 1;
  updateCarousel();
});

nextBtn.addEventListener("click", () => {
  currentIndex = currentIndex === maxIndex ? 0 : currentIndex + 1;
  updateCarousel();
});

backBtn.addEventListener("click", () => {
  escapeCount = 0;
  hint.textContent = "Попробуй ответить честно 💘";
  noBtn.style.position = "relative";
  noBtn.style.left = "auto";
  noBtn.style.top = "auto";
  showQuestion();
});

window.addEventListener("resize", () => {
  if (!questionScreen.classList.contains("hidden")) {
    noBtn.style.position = "relative";
    noBtn.style.left = "auto";
    noBtn.style.top = "auto";
  }
});
