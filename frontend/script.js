const posts = [
    {
        id: 1,
        author: "Marine Dubosc",
        role: "Chef de projet",
        content: "On vient de valider les maquettes finales du projet ! Bravo à toute l'équipe design. On attaque le dev dès lundi. 🚀 #TeamConnectIn",
        likes: 24,
        comments: 5,
        time: "Il y a 15 min",
        avatar: "https://ui-avatars.com/api/?name=Marine+Dubosc&background=ec4899&color=fff"
    },
    {
        id: 2,
        author: "Kévin Bernard",
        role: "DevOps",
        content: "Petit rappel : maintenance serveurs prévue ce soir à 22h. Prévoyez vos commits avant ! 😉",
        likes: 8,
        comments: 2,
        time: "Il y a 1h",
        avatar: "https://ui-avatars.com/api/?name=Kevin+Bernard&background=6366f1&color=fff"
    }
];

function renderFeed() {
    const feed = document.getElementById('feed');
    feed.innerHTML = posts.map(post => `
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition hover:border-blue-200">
            <div class="p-5">
                <div class="flex justify-between items-start mb-4">
                    <div class="flex items-center gap-3">
                        <img src="${post.avatar}" class="w-12 h-12 rounded-xl">
                        <div>
                            <h4 class="font-bold text-slate-900">${post.author}</h4>
                            <p class="text-[11px] font-bold text-blue-600 uppercase tracking-widest">${post.role}</p>
                        </div>
                    </div>
                    <span class="text-xs text-slate-400">${post.time}</span>
                </div>
                <p class="text-slate-600 text-[15px] leading-relaxed mb-4">${post.content}</p>
                
                <div class="flex items-center gap-6 pt-4 border-t border-slate-50">
                    <button class="flex items-center gap-2 text-slate-400 hover:text-red-500 transition font-bold text-sm">
                        <i class="fa-regular fa-heart text-lg"></i> ${post.likes}
                    </button>
                    <button class="flex items-center gap-2 text-slate-400 hover:text-blue-600 transition font-bold text-sm">
                        <i class="fa-regular fa-comment text-lg"></i> ${post.comments}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

document.getElementById('submitPost').addEventListener('click', () => {
    const content = document.getElementById('postContent').value;
    if(!content) return;
    
    // Logique d'ajout simplifiée pour la démo
    posts.unshift({
        id: Date.now(),
        author: "Anassi User",
        role: "Développeur Frontend",
        content: content,
        likes: 0,
        comments: 0,
        time: "À l'instant",
        avatar: "https://ui-avatars.com/api/?name=Anassi+User&background=2563eb&color=fff"
    });
    
    document.getElementById('postContent').value = '';
    renderFeed();
});

renderFeed();