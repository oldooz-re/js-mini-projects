const themeToggle = document.getElementById("themeToggle");
const themeCircles = document.querySelectorAll(".theme-circle");
const modal = document.getElementById("exerciseModal");
const foldedPaper = document.querySelector(".folded-paper");
const closeModal = document.getElementById("closeModal");
const exerciseContent = document.getElementById("exerciseContent");
const showExerciseButtons = document.querySelectorAll(".show-exercise");

let darkMode = false;

// 💡 تغییر تم رنگی
themeCircles.forEach(circle => {
  circle.addEventListener("click", () => {
    document.body.className = circle.dataset.theme;
    themeCircles.forEach(c => c.classList.remove("active"));
    circle.classList.add("active");
  });
});

// 🌙 دارک مود
themeToggle.addEventListener("click", () => {
  darkMode = !darkMode;
  document.body.classList.toggle("dark", darkMode);
  themeToggle.textContent = darkMode ? "☀️" : "🌙";
});

// 📄 نمایش مودال با افکت
showExerciseButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    setTimeout(() => foldedPaper.classList.add("open"), 50);

    // محتوای تمرین ۱ (افکت ماوس)
    exerciseContent.innerHTML = `
      <div id="shapeBox"
           class="absolute top-1/2 left-1/2 w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2">
      </div>
    `;

    const shapeBox = document.getElementById("shapeBox");
    exerciseContent.onmousemove = e => {
      const rect = exerciseContent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      shapeBox.style.transform = `translate(${x - 40}px, ${y - 40}px)`;
    };
  });
});

// ❌ بستن مودال
closeModal.addEventListener("click", () => {
  foldedPaper.classList.remove("open");
  setTimeout(() => modal.classList.add("hidden"), 400);
});
