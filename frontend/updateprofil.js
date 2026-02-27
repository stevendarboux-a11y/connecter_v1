        // MENU BURGER LOGIC
        const burgerBtn = document.getElementById('burger-menu');
        const closeBtn = document.getElementById('close-menu');
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('mobile-overlay');

        function toggleMenu() {
            sidebar.classList.toggle('-translate-x-full');
            overlay.classList.toggle('hidden');
            document.body.classList.toggle('overflow-hidden');
        }

        burgerBtn.addEventListener('click', toggleMenu);
        closeBtn.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);

        // MOBILE SEARCH LOGIC
        const searchToggle = document.getElementById('search-toggle');
        const mobileSearchBar = document.getElementById('mobile-search-bar');

        searchToggle.addEventListener('click', () => {
            mobileSearchBar.classList.toggle('hidden');
            // Focus automatique sur l'input quand on l'ouvre
            if (!mobileSearchBar.classList.contains('hidden')) {
                mobileSearchBar.querySelector('input').focus();
            }
        });