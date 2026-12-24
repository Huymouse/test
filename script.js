const menu = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menu.onclick = () => nav.classList.toggle("show");

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".product-card");

filters.forEach(filter => {
  filter.onclick = () => {
    filters.forEach(item => item.classList.remove("active"));
    filter.classList.add("active");

    const type = filter.dataset.filter;

    cards.forEach(card => {
      card.style.display =
        type === "all" || card.dataset.type === type
          ? "block"
          : "none";
    });
  };
});
