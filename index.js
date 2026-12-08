const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.topic-card');
const filterBtns = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('noResults');

let currentCategory = 'all';
let currentQuery = '';

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
            b.classList.remove('bg-pink-500', 'text-white', 'font-semibold');
            b.classList.add('bg-slate-900', 'text-slate-400');
        });
        btn.classList.remove('bg-slate-900', 'text-slate-400');
        btn.classList.add('bg-pink-500', 'text-white', 'font-semibold');

        currentCategory = btn.getAttribute('data-filter');
        filterCards();
    });
});

searchInput.addEventListener('input', (e) => {
    currentQuery = e.target.value.toLowerCase().trim();
    filterCards();
});

function filterCards() {
    let visibleCount = 0;

    cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const text = card.textContent.toLowerCase();
        const matchesCategory = currentCategory === 'all' || category === currentCategory;
        const matchesSearch = currentQuery === '' || text.includes(currentQuery);

        if (matchesCategory && matchesSearch) {
            card.style.display = 'flex';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    noResults.classList.toggle('hidden', visibleCount !== 0);
}

function resetSearch() {
    searchInput.value = '';
    currentQuery = '';
    filterBtns[0].click();
}
