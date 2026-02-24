// MODALE POUR LA CREATION DE COMPTE & CONNEXION

// Éléments pour l'inscription
const regModal = document.getElementById('registerModal');
const openRegBtn = document.getElementById('openRegister');
const closeRegBtn = document.getElementById('closeRegister');

// Éléments pour la connexion
const loginModal = document.getElementById('loginModal');
const openLoginBtn = document.getElementById('openLogin');
const closeLoginBtn = document.getElementById('closeLogin');

// Fonctions génériques pour afficher/cacher les modales
function showModal(m) { 
    if (m) {
        m.classList.replace('hidden', 'flex'); 
        document.body.style.overflow = 'hidden'; 
    }
}

function hideModal(m) { 
    if (m) {
        m.classList.replace('flex', 'hidden'); 
        document.body.style.overflow = 'auto'; 
    }
}

// Événements Inscription
if (openRegBtn) openRegBtn.onclick = () => showModal(regModal);
if (closeRegBtn) closeRegBtn.onclick = () => hideModal(regModal);

// Événements Connexion
if (openLoginBtn) openLoginBtn.onclick = () => showModal(loginModal);
if (closeLoginBtn) closeLoginBtn.onclick = () => hideModal(loginModal);

// Fermer en cliquant sur le fond sombre (pour les deux)
window.onclick = (e) => {
    if (e.target === regModal) hideModal(regModal);
    if (e.target === loginModal) hideModal(loginModal);
};
