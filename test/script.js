const card = document.querySelector(".card");

card.addEventListener("mousemove", (e) => {
  let x = e.offsetX;
  let y = e.offsetY;

  let rotateY = (x / card.clientWidth - 0.5) * 20;
  let rotateX = (y / card.clientHeight - 0.5) * -20;

  card.style.transform = `
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
  `;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateX(0) rotateY(0)";
});
