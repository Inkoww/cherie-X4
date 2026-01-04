document.addEventListener("DOMContentLoaded", () => {
  /* ================= FILTER OPEN/CLOSE ================= */

  const filterBtn = document.querySelector(".filter-btn");
  const filterPanel = document.querySelector(".filter-panel");
  const filterOverlay = document.querySelector(".filter-overlay");
  const filterClose = document.querySelector(".filter-close");

  function openFilter() {
    if (!filterPanel || !filterOverlay) return;
    filterPanel.classList.add("open");
    filterOverlay.classList.add("show");
  }

  function closeFilter() {
    if (!filterPanel || !filterOverlay) return;
    filterPanel.classList.remove("open");
    filterOverlay.classList.remove("show");
  }

  if (filterBtn) filterBtn.addEventListener("click", openFilter);
  if (filterClose) filterClose.addEventListener("click", closeFilter);
  if (filterOverlay) filterOverlay.addEventListener("click", closeFilter);

  /* ================= CARD CACHE (restore positions) ================= */

  const cards = Array.from(document.querySelectorAll(".product-card"));
  const filteredGrid = document.querySelector(".filtered-grid");
  const normalGrids = Array.from(
    document.querySelectorAll(".product-grid:not(.filtered-grid)")
  );
  const banners = Array.from(document.querySelectorAll(".filter-banner"));

  // запоминаем исходный контейнер и позицию каждой карточки (чтобы вернуть обратно)
  const originalPlacement = new Map();
  cards.forEach((card) => {
    originalPlacement.set(card, {
      parent: card.parentElement,
      next: card.nextElementSibling, // может быть null — значит был последним
    });
  });

  function restoreCardsToOriginalPlaces() {
    cards.forEach((card) => {
      const info = originalPlacement.get(card);
      if (!info || !info.parent) return;

      // возвращаем display
      card.style.display = "block";

      // вставляем обратно на прежнее место
      if (info.next && info.next.parentElement === info.parent) {
        info.parent.insertBefore(card, info.next);
      } else {
        info.parent.appendChild(card);
      }
    });
  }

  function showNormalLayout() {
    // скрываем filtered-grid
    if (filteredGrid) filteredGrid.style.display = "none";
    // показываем обычные гриды
    normalGrids.forEach((g) => (g.style.display = "grid"));
    // показываем баннеры
    banners.forEach((b) => (b.style.display = ""));
  }

  function showFilteredLayout() {
    if (filteredGrid) filteredGrid.style.display = "grid";
    normalGrids.forEach((g) => (g.style.display = "none"));
    banners.forEach((b) => (b.style.display = "none"));
  }

  /* ================= COLOR PICK (just UI) ================= */

  document.querySelectorAll(".color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      const parent = dot.closest(".color-options");
      if (!parent) return;
      parent.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
    });
  });

  /* ================= APPLY FILTERS / SORT ================= */

  const confirmBtn = document.querySelector(".filter-confirm");
  const clearBtn = document.querySelector(".clear-filters");

  function getSelectedColors() {
    // берем только те чекбоксы, которые находятся в блоке COLOR
    const colorSection = document.querySelector(".filter-section .h42")?.closest(".filter-section");
    if (!colorSection) return [];

    return Array.from(colorSection.querySelectorAll("input[type='checkbox']:checked")).map((i) =>
      i.value.trim().toLowerCase()
    );
  }

  function getSelectedSizes() {
    const sizeSection = document.querySelector(".filter-section .h43")?.closest(".filter-section");
    if (!sizeSection) return [];

    return Array.from(sizeSection.querySelectorAll("input[type='checkbox']:checked")).map((i) =>
      i.value.trim().toLowerCase()
    );
  }

  function getSortValue() {
    const checked = document.querySelector("input[name='sort']:checked");
    return checked ? checked.value : null;
  }

  function hasAnyFilterActive() {
    const anyChecked = document.querySelectorAll(".filter-panel input[type='checkbox']:checked").length > 0;
    const anySort = !!getSortValue();
    return anyChecked || anySort;
  }

  function applyFilters() {
    if (!filteredGrid) return;

    const selectedColors = getSelectedColors();
    const selectedSizes = getSelectedSizes();
    const sortValue = getSortValue();

    // выбрать подходящие карточки
    let matched = cards.filter((card) => {
      const cardColorsRaw = (card.dataset.color || "").trim();
      const cardColors = cardColorsRaw ? cardColorsRaw.split(/\s+/).filter(Boolean) : [];

      const cardSize = (card.dataset.size || "").trim().toLowerCase();

      const colorMatch =
        selectedColors.length === 0 || selectedColors.some((c) => cardColors.includes(c));

      const sizeMatch =
        selectedSizes.length === 0 || selectedSizes.includes(cardSize);

      return colorMatch && sizeMatch;
    });

    // сортировка по цене (числом!)
    if (sortValue === "low-high") {
      matched.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    } else if (sortValue === "high-low") {
      matched.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    }

    // если вообще ничего не выбрано — возвращаем нормальный дизайн
    if (!hasAnyFilterActive()) {
      restoreCardsToOriginalPlaces();
      showNormalLayout();
      return;
    }

    // включаем режим "filtered"
    showFilteredLayout();

    // очистить filteredGrid (на всякий)
    filteredGrid.innerHTML = "";

    // добавить подходящие наверх в одном месте
    matched.forEach((card) => {
      card.style.display = "block";
      filteredGrid.appendChild(card);
    });

    // неподходящие скрываем (чтобы не мелькали если где-то остались)
    cards.forEach((card) => {
      if (!matched.includes(card)) card.style.display = "none";
    });
  }

  function clearFilters() {
    // снять все radio + checkbox
    document.querySelectorAll("input[name='sort']").forEach((r) => (r.checked = false));
    document.querySelectorAll(".filter-panel input[type='checkbox']").forEach((c) => (c.checked = false));

    // убрать active у кружочков
    document.querySelectorAll(".color-dot.active").forEach((d) => d.classList.remove("active"));

    // вернуть карточки на места
    restoreCardsToOriginalPlaces();
    // вернуть баннеры/гриды
    showNormalLayout();
  }

  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      applyFilters();
      closeFilter();
    });
  }

  if (clearBtn) clearBtn.addEventListener("click", clearFilters);

  /* ================= SEARCH (DJANGO -> /category/<slug>/ ) ================= */

  const searchWrapper = document.querySelector(".search-wrapper");
  const searchIcon = document.querySelector(".search-icon");
  const searchInput = document.querySelector(".search-input");
  const suggestionsBox = document.querySelector(".search-suggestions");

  const categories = [
    { name: "coats", slug: "coats" },
    { name: "skirts", slug: "skirts" },
    { name: "trousers", slug: "trousers" },
    { name: "tops", slug: "tops" },
    { name: "shirts", slug: "shirts" },
    { name: "hoodies", slug: "hoodies" },
    { name: "cardigans", slug: "cardigans" },
    { name: "dress", slug: "dress" },
    { name: "accessories", slug: "accessories" },
    { name: "bags", slug: "bags" },
    { name: "shoes", slug: "shoes" },
  ];

  if (searchIcon && searchWrapper && searchInput) {
    searchIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      searchWrapper.classList.toggle("active");
      searchInput.focus();
    });
  }

  document.addEventListener("click", () => {
    if (searchWrapper) searchWrapper.classList.remove("active");
    if (suggestionsBox) suggestionsBox.style.display = "none";
  });

  if (searchInput && suggestionsBox) {
    searchInput.addEventListener("click", (e) => e.stopPropagation());
    suggestionsBox.addEventListener("click", (e) => e.stopPropagation());

    searchInput.addEventListener("input", () => {
      const value = searchInput.value.toLowerCase().trim();
      suggestionsBox.innerHTML = "";

      if (!value) {
        suggestionsBox.style.display = "none";
        return;
      }

      const filtered = categories.filter((item) => item.name.startsWith(value));

      filtered.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item.name;

        li.addEventListener("click", () => {
          window.location.href = `/category/${item.slug}/`;
        });

        suggestionsBox.appendChild(li);
      });

      suggestionsBox.style.display = filtered.length ? "block" : "none";
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const value = searchInput.value.toLowerCase().trim();
        const match = categories.find((item) => item.name === value);
        if (match) window.location.href = `/category/${match.slug}/`;
      }
    });
  }

  /* ================= MENU ================= */

  const menuBtn = document.getElementById("openMenu");
  const sideMenu = document.getElementById("sideMenu");
  const closeMenu = document.getElementById("closeMenu");
  const menuOverlay = document.getElementById("menuOverlay");

  function openMenu() {
    if (!sideMenu || !menuOverlay) return;
    sideMenu.classList.add("active");
    menuOverlay.classList.add("active");
  }

  function closeMenuFn() {
    if (!sideMenu || !menuOverlay) return;
    sideMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
  }

  if (menuBtn) menuBtn.addEventListener("click", openMenu);
  if (closeMenu) closeMenu.addEventListener("click", closeMenuFn);
  if (menuOverlay) menuOverlay.addEventListener("click", closeMenuFn);
});

/* ================= PRODUCT CARD CLICK ================= */

document.querySelectorAll(".product-card").forEach((card) => {
  card.addEventListener("click", (e) => {

    // ❗ если кликнули по color-dot — НЕ переходим
    if (e.target.closest(".color-dot")) return;

    const url = card.dataset.href;
    if (url) {
      window.location.href = url;
    }
  });
});
