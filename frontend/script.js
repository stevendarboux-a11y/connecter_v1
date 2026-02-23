// MODALE POUR LA CREATION DE COMPTE
const modal = document.getElementById('registerModal');
const openBtn = document.getElementById('openRegister');
const closeBtn = document.getElementById('closeRegister');

openBtn.addEventListener('click', () => {
    modal.classList.replace('hidden', 'flex');
});

closeBtn.addEventListener('click', () => {
    modal.classList.replace('flex', 'hidden');
});

// Fermer si on clique sur le fond sombre
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.replace('flex', 'hidden');
    }
});

// MODALE POUR SE CONNECTER
// Éléments pour l'inscription
const regModal = document.getElementById('registerModal');
const openRegBtn = document.getElementById('openRegister');
const closeRegBtn = document.getElementById('closeRegister');

// Éléments pour la connexion
const loginModal = document.getElementById('loginModal');
const openLoginBtn = document.getElementById('openLogin');
const closeLoginBtn = document.getElementById('closeLogin');

// Fonctions génériques
function showModal(m) { m.classList.replace('hidden', 'flex'); document.body.style.overflow = 'hidden'; }
function hideModal(m) { m.classList.replace('flex', 'hidden'); document.body.style.overflow = 'auto'; }

// Événements Inscription
openRegBtn.onclick = () => showModal(regModal);
closeRegBtn.onclick = () => hideModal(regModal);

// Événements Connexion
openLoginBtn.onclick = () => showModal(loginModal);
closeLoginBtn.onclick = () => hideModal(loginModal);

// Fermer en cliquant sur le fond (pour les deux)
window.onclick = (e) => {
    if (e.target === regModal) hideModal(regModal);
    if (e.target === loginModal) hideModal(loginModal);
};