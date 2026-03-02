/**
 * delete-account.js
 */
document.addEventListener('DOMContentLoaded', () => {

    // --- GESTION DE LA RECHERCHE MOBILE ---
    const searchTrigger = document.getElementById('search-trigger');
    const mobileSearchBar = document.getElementById('mobile-search-bar');

    if (searchTrigger && mobileSearchBar) {
        searchTrigger.addEventListener('click', () => {
            mobileSearchBar.classList.toggle('hidden');
        });
    }

    // --- GESTION DE LA NAVIGATION (SIDEBAR) ---
    // --- GESTION DE LA NAVIGATION (SIDEBAR) ---
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    const toggleMenu = () => {
        sidebar.classList.toggle('-translate-x-full');
        overlay.classList.toggle('hidden');
    };

    if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
    if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
    if (overlay) overlay.addEventListener('click', toggleMenu);

    // --- LOGIQUE DE SUPPRESSION ---
    const btnKeepContent = document.getElementById('keep-content');
    const btnDeleteContent = document.getElementById('delete-content');

    // Action : Supprimer le compte mais GARDER les posts
    btnKeepContent?.addEventListener('click', (e) => {
        e.preventDefault();
        const confirmFirst = confirm("Supprimer votre profil ? Vos publications resteront visibles.");
        if (confirmFirst) {
            console.log("Appel API : Suppression compte (soft delete)");
            // TODO: Ajouter le fetch vers Laravel ici
        }
    });

    // Action : TOUT supprimer
    btnDeleteContent?.addEventListener('click', (e) => {
        e.preventDefault();
        const confirmSecond = confirm("ATTENTION : Voulez-vous vraiment supprimer votre compte eT tout votre contenu ?");
        if (confirmSecond) {
            console.log("Appel API : Suppression totale");
            // TODO: Ajouter le fetch vers Laravel ici
        }
    });
});