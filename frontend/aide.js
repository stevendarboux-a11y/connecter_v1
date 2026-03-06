document.addEventListener('DOMContentLoaded', () => {
    // Sélection des éléments
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const searchTrigger = document.getElementById('search-trigger');
    const mobileSearch = document.getElementById('mobile-search-bar');

    // --- Gestion du Menu Mobile ---
    const toggleMenu = (isOpen) => {
        if (isOpen) {
            sidebar.classList.remove('-translate-x-full');
            overlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Empêche le scroll
        } else {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
            document.body.style.overflow = 'auto'; // Réactive le scroll
        }
    };

    if (menuBtn) menuBtn.addEventListener('click', () => toggleMenu(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
    if (overlay) overlay.addEventListener('click', () => toggleMenu(false));

    // --- Gestion de la recherche mobile ---
    if (searchTrigger && mobileSearch) {
        searchTrigger.addEventListener('click', () => {
            mobileSearch.classList.toggle('hidden');
            if (!mobileSearch.classList.contains('hidden')) {
                mobileSearch.querySelector('input')?.focus();
            }
        });
    }

    // Fermeture avec la touche Échap
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            toggleMenu(false);
            mobileSearch?.classList.add('hidden');
        }
    });
});