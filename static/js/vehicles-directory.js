(() => {
  "use strict";
  const controls = document.getElementById("vehicle-filters");
  if (!controls) return;
  const input = document.getElementById("vehicle-search");
  const status = document.getElementById("vehicle-filter-status");
  const normal = text => text.toLocaleLowerCase("ru").replace(/ё/g, "е").replace(/[^\p{L}\p{N}]+/gu, "");
  const rows = [...document.querySelectorAll("[data-vehicle-row]")].map(el => [el, normal(el.textContent)]);
  function show() {
    const terms = input.value.trim().split(/\s+/).map(normal).filter(Boolean);
    let shown = 0;
    for (const [el, searchable] of rows) {
      const match = terms.every(term => searchable.includes(term));
      el.hidden = !match; if (match) shown++;
    }
    status.textContent = shown ? "Показано моделей: " + shown + " из " + rows.length : "Совпадений нет. Попробуйте другую марку или модель.";
  }
  input.addEventListener("input", show);
  controls.hidden = false;
  show();
})();
