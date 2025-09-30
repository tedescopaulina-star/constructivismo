document.addEventListener("DOMContentLoaded", () => {
  const obras = document.querySelectorAll(".obra");
  const modal = document.getElementById("modal-obras");
  const modalImg = document.getElementById("modal-obras-img");
  const modalTitle = document.getElementById("modal-obras-title");
  const modalAuthor = document.getElementById("modal-obras-author");
  const closeBtn = document.querySelector(".close-obras");

  obras.forEach(obra => {
    obra.addEventListener("click", () => {
      const img = obra.querySelector("img");
      const title = obra.querySelector("h3").textContent;
      const author = obra.querySelector("p").textContent;

      modal.style.display = "flex";
      modalImg.src = img.src;
      modalTitle.textContent = title;
      modalAuthor.textContent = author;
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // cerrar clickeando afuera del cuadro
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

