document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Reveal Framework Engine
  AOS.init({
    duration: 850,
    easing: "ease-out-cubic",
    once: true,
  });

  // 2. Twin Node Cursor Dynamics
  const cursor = document.querySelector(".custom-cursor");
  const cursorDot = document.querySelector(".custom-cursor-dot");

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;

    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
  });

  document.querySelectorAll("a, button, [role='button']").forEach((elem) => {
    elem.addEventListener("mouseenter", () => {
      cursor.style.width = "50px";
      cursor.style.height = "50px";
      cursor.style.backgroundColor = "rgba(147, 51, 234, 0.05)";
    });
    elem.addEventListener("mouseleave", () => {
      cursor.style.width = "36px";
      cursor.style.height = "36px";
      cursor.style.backgroundColor = "transparent";
    });
  });

  // 3. Mobile Device Navigation Drawer Controller
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }
});
