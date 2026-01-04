
const filterBtn = document.querySelector(".filter-btn"); 
const filterPanel = document.querySelector(".filter-panel");
const filterOverlay = document.querySelector(".filter-overlay");
const filterClose = document.querySelector(".filter-close");

filterBtn.addEventListener("click", () => {
    filterPanel.classList.add("open");
    filterOverlay.classList.add("show");
});

filterClose.addEventListener("click", () => {
    filterPanel.classList.remove("open");
    filterOverlay.classList.remove("show");
});

filterOverlay.addEventListener("click", () => {
    filterPanel.classList.remove("open");
    filterOverlay.classList.remove("show");
});


document.querySelectorAll(".color-dot").forEach(dot => {
    dot.addEventListener("click", () => {
        const parent = dot.closest(".color-options");

        parent.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));

        dot.classList.add("active");

        const card = dot.closest(".product-card");
        card.dataset.selectedColor = dot.dataset.color;
    });
});




const cards = document.querySelectorAll(".product-card");
const confirmBtn = document.querySelector(".filter-confirm");
const clearBtn = document.querySelector(".clear-filters");

const sortInputs = document.querySelectorAll("input[name='sort']");
const colorInputs = document.querySelectorAll("input[type='checkbox'][value]");
const sizeInputs = document.querySelectorAll("input[type='checkbox'][value]");


confirmBtn.addEventListener("click", () => {
    applyFilters();
    closePanel();
});

function closePanel() {
    filterPanel.classList.remove("open");
    filterOverlay.classList.remove("show");
}

function applyFilters() {

    let sortValue = document.querySelector("input[name='sort']:checked");
    sortValue = sortValue ? sortValue.value : null;

    let sortedCards = Array.from(cards);

    if (sortValue === "low-high") {
        sortedCards.sort((a, b) => a.dataset.price - b.dataset.price);
    }
    if (sortValue === "high-low") {
        sortedCards.sort((a, b) => b.dataset.price - a.dataset.price);
    }

    const grid = document.querySelector(".product-grid");
    sortedCards.forEach(card => grid.appendChild(card));


    const selectedColors = [...document.querySelectorAll("input[type='checkbox']:checked")]
        .filter(el => ["black","white","blue","brown","red","pink","green","teal","gray","maroon"].includes(el.value))
        .map(el => el.value);

    const selectedSizes = [...document.querySelectorAll("input[type='checkbox']:checked")]
        .filter(el => ["small","medium","large"].includes(el.value))
        .map(el => el.value);


    cards.forEach(card => {

        const cardColors = card.dataset.color.split(" ");
        const cardSize = card.dataset.size;

        const colorMatch = selectedColors.length === 0 || selectedColors.some(c => cardColors.includes(c));

        const sizeMatch = selectedSizes.length === 0 || selectedSizes.includes(cardSize);

        if (colorMatch && sizeMatch) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}




clearBtn.addEventListener("click", () => {
    sortInputs.forEach(r => (r.checked = false));

    document.querySelectorAll("input[type='checkbox']").forEach(c => (c.checked = false));

    cards.forEach(card => (card.style.display = "block"));

    document.querySelectorAll(".color-dot.active").forEach(dot => dot.classList.remove("active"));
});


/* ================= SEARCH ================= */

const searchWrapper = document.querySelector('.search-wrapper');
const searchIcon = document.querySelector('.search-icon');
const searchInput = document.querySelector('.search-input');
const suggestionsBox = document.querySelector('.search-suggestions');

const products = [
    { name: 'jackets',     url: '../jackets page/jackets.html' },
    { name: 'coat',        url: '../coats page/coats.html' },
    { name: 'trousers',    url: '../trousers page/trousers.html' },
    { name: 'tops',        url: '../tops page/tops.html' },
    { name: 'shirts',     url: '../shirts page/shirts.html' },
    { name: 'hoodie',      url: '../hoodie page/hoodie.html' },
    { name: 'cardigans',  url: '../cardigans/cardigans.html' },
    { name: 'skirts',     url: '../skirts page/skirts.html' },
    { name: 'dress',       url: '../dress page/dress.html' },
    { name: 'accessories', url: '../accesories page/accesories.html' },
    { name: 'shoes',       url: '../shoes page/shoes.html' },
    { name: 'bags',        url: '../bags page/bags.html' }
];

// открыть поиск
searchIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    searchWrapper.classList.toggle('active');
    searchInput.focus();
});

// клики внутри поиска не закрывают его
searchInput.addEventListener('click', e => e.stopPropagation());
suggestionsBox.addEventListener('click', e => e.stopPropagation());

// ввод текста
searchInput.addEventListener('input', () => {
    const value = searchInput.value.toLowerCase().trim();
    suggestionsBox.innerHTML = '';

    if (!value) {
        suggestionsBox.style.display = 'none';
        return;
    }

    const filtered = products.filter(item =>
        item.name.startsWith(value)
    );

    filtered.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.name;

        // клик по подсказке — ТОЛЬКО подставляет текст
        li.addEventListener('click', () => {
            searchInput.value = item.name;
            suggestionsBox.style.display = 'none';
        });

        suggestionsBox.appendChild(li);
    });

    suggestionsBox.style.display = filtered.length ? 'block' : 'none';
});

// переход ТОЛЬКО по Enter
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const value = searchInput.value.toLowerCase().trim();

        const match = products.find(item => item.name === value);

        if (match) {
            window.location.href = match.url;
        }
    }
});

// клик вне поиска — закрывает
document.addEventListener('click', () => {
    searchWrapper.classList.remove('active');
    suggestionsBox.style.display = 'none';
});



const menuBtn = document.querySelector('.right-block img[alt="Menu"]');
const sideMenu = document.getElementById('sideMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('menuOverlay');

menuBtn.addEventListener('click', () => {
    sideMenu.classList.add('active');
    overlay.classList.add('active');
});

function closeMenuFn() {
    sideMenu.classList.remove('active');
    overlay.classList.remove('active');
}

closeMenu.addEventListener('click', closeMenuFn);
overlay.addEventListener('click', closeMenuFn);
