document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".project-carousel").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".project-shot"));
  const projectCard = carousel.closest(".project-card-featured");
  let activeIndex = 0;
  let isHovered = false;
  let hasFocus = false;

  if (slides.length < 2) return;

  const advanceSlide = () => {
    activeIndex = (activeIndex + 1) % slides.length;
    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });
  };

  carousel.addEventListener("mouseenter", () => {
    isHovered = true;
  });
  carousel.addEventListener("mouseleave", () => {
    isHovered = false;
  });
  projectCard.addEventListener("focusin", () => {
    hasFocus = true;
  });
  projectCard.addEventListener("focusout", (event) => {
    if (!projectCard.contains(event.relatedTarget)) hasFocus = false;
  });

  window.setInterval(() => {
    if (!isHovered && !hasFocus && !document.hidden) advanceSlide();
  }, 5000);
});
