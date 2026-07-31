const grid = document.querySelector("#recipe-grid");
const searchInput = document.querySelector("#search");
const filterBar = document.querySelector("#filters");
const emptyState = document.querySelector("#empty-state");
const clearSearch = document.querySelector("#clear-search");
const dialog = document.querySelector("#recipe-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector(".dialog-close");

let activeCategory = "All";

const categories = ["All", ...new Set(RECIPES.map((recipe) => recipe.category))];

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderFilters() {
  filterBar.innerHTML = categories.map((category) => `
    <button class="filter-btn${category === activeCategory ? " active" : ""}"
      type="button" data-category="${escapeHTML(category)}"
      aria-pressed="${category === activeCategory}">
      ${escapeHTML(category)}
    </button>
  `).join("");
}

function searchableText(recipe) {
  return [recipe.title, recipe.category, recipe.summary, ...recipe.ingredients, ...recipe.steps]
    .join(" ")
    .toLocaleLowerCase();
}

function currentRecipes() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  return RECIPES.filter((recipe) => {
    const matchesCategory = activeCategory === "All" || recipe.category === activeCategory;
    const matchesQuery = !query || searchableText(recipe).includes(query);
    return matchesCategory && matchesQuery;
  });
}

function renderRecipes() {
  const recipes = currentRecipes();
  emptyState.hidden = recipes.length !== 0;

  grid.innerHTML = recipes.map((recipe) => {
    const index = RECIPES.indexOf(recipe) + 1;
    return `
      <button class="recipe-card" type="button" data-recipe="${escapeHTML(recipe.id)}"
        aria-label="Open ${escapeHTML(recipe.title)} recipe">
        <span class="card-top">
          <span class="card-number">${String(index).padStart(2, "0")}</span>
          <span class="card-arrow" aria-hidden="true">↗</span>
        </span>
        <h3>${escapeHTML(recipe.title)}</h3>
        <span class="card-summary">${escapeHTML(recipe.summary)}</span>
        <span class="card-footer">
          <span class="card-tag">${escapeHTML(recipe.category)}</span>
          <span class="card-page">notebook p. ${recipe.page}</span>
        </span>
      </button>
    `;
  }).join("");
}

function openRecipe(recipe, updateHash = true) {
  if (!recipe) return;
  dialogContent.innerHTML = `
    <article class="dialog-layout">
      <a class="dialog-scan" href="${escapeHTML(recipe.image)}" target="_blank" rel="noopener"
        aria-label="Open the full original scan for ${escapeHTML(recipe.title)}">
        <img src="${escapeHTML(recipe.image)}" alt="Original handwritten notebook page for ${escapeHTML(recipe.title)}">
      </a>
      <div class="dialog-body">
        <p class="dialog-kicker">Notebook page ${recipe.page} · ${escapeHTML(recipe.category)}</p>
        <h2 id="dialog-title">${escapeHTML(recipe.title)}</h2>
        <p class="dialog-summary">${escapeHTML(recipe.summary)}</p>
        <div class="recipe-meta">
          <span>${recipe.ingredients.length} ingredients</span>
          <span>${recipe.steps.length} steps</span>
          <span>Vegetarian</span>
        </div>
        <section class="recipe-section">
          <h3>Ingredients</h3>
          <ul class="ingredients">
            ${recipe.ingredients.map((ingredient) => `<li>${escapeHTML(ingredient)}</li>`).join("")}
          </ul>
        </section>
        <section class="recipe-section">
          <h3>Method</h3>
          <ol class="steps">
            ${recipe.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}
          </ol>
        </section>
        <a class="scan-link" href="${escapeHTML(recipe.image)}" target="_blank" rel="noopener">View original notebook scan ↗</a>
        <p class="transcription-note">Computerized from the original handwritten note. Where no measurement was recorded, use your judgment and season to taste.</p>
      </div>
    </article>
  `;

  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
  if (updateHash) history.replaceState(null, "", `#recipe=${recipe.id}`);
}

function closeRecipe(updateHash = true) {
  if (dialog.open) dialog.close();
  document.body.classList.remove("dialog-open");
  if (updateHash && location.hash.startsWith("#recipe=")) {
    history.replaceState(null, "", `${location.pathname}${location.search}`);
  }
}

function openFromHash() {
  if (!location.hash.startsWith("#recipe=")) return;
  const id = decodeURIComponent(location.hash.slice("#recipe=".length));
  openRecipe(RECIPES.find((recipe) => recipe.id === id), false);
}

filterBar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderRecipes();
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-recipe]");
  if (!card) return;
  openRecipe(RECIPES.find((recipe) => recipe.id === card.dataset.recipe));
});

searchInput.addEventListener("input", renderRecipes);
clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All";
  renderFilters();
  renderRecipes();
  searchInput.focus();
});

dialogClose.addEventListener("click", () => closeRecipe());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeRecipe();
});
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeRecipe();
});

document.addEventListener("keydown", (event) => {
  const isTyping = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
  if (event.key === "/" && !isTyping && !dialog.open) {
    event.preventDefault();
    searchInput.focus();
  }
});

window.addEventListener("hashchange", openFromHash);

renderFilters();
renderRecipes();
openFromHash();
