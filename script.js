function search() {
  const input = document.getElementById("category-search");
  if (!input) return;

  const cards = [...document.querySelectorAll(".directory .category-card")];
  const groups = [...document.querySelectorAll(".directory .directory-group")];
  const empty = document.getElementById("no-results");

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach(card => {
      // Search the topic card's heading and description only.
      const title = card.querySelector("h3")?.textContent || "";
      const description = card.querySelector("p")?.textContent || "";
      const matches = `${title} ${description}`.toLowerCase().includes(query);

      card.hidden = !matches;
      if (matches) visible++;
    });

    groups.forEach(group => {
      group.hidden = !group.querySelector(".category-card:not([hidden])");
    });

    if (empty) empty.hidden = visible !== 0;
  });
}

document.addEventListener("DOMContentLoaded", search);
