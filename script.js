  function search() {
    const input = document.getElementById('category-search');
    const cards = [...document.querySelectorAll('.directory .category-card')];
    const groups = [...document.querySelectorAll('.directory .directory-group')];
    const empty = document.getElementById('no-results');

    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach(card => {
        const matches = !query || `${card.textContent} ${card.dataset.search}`.toLowerCase().includes(query);
        card.hidden = !matches;
        if (matches) visible++;
      });

      groups.forEach(group => {
        group.hidden = !group.querySelector('.category-card:not([hidden])');
      });

      empty.hidden = visible !== 0;
    });
  })();
