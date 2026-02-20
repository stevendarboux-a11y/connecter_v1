        // Exemple de données simulées (en attendant l'API)
        const mockPosts = [
            { id: 1, user: "Alice Martin", content: "Super fier du déploiement de ce matin ! ", likes: 12 },
            { id: 2, user: "Jean Dupont", content: "Quelqu'un a une reco pour une doc sur Laravel Sanctum ?", likes: 5 }
        ];

        const feed = document.getElementById('feed');

        function renderPosts(posts) {
            feed.innerHTML = posts.map(post => `
                <div class="bg-white rounded-lg shadow overflow-hidden">
                    <div class="p-4">
                        <div class="flex items-center mb-3">
                            <div class="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                                ${post.user[0]}
                            </div>
                            <div class="ml-3">
                                <p class="font-bold text-gray-800">${post.user}</p>
                                <p class="text-xs text-gray-500">Il y a 2 heures</p>
                            </div>
                        </div>
                        <p class="text-gray-700 leading-relaxed">${post.content}</p>
                    </div>
                    <div class="px-4 py-3 bg-gray-50 border-t flex space-x-6 text-gray-600 text-sm">
                        <button class="hover:text-blue-600"><i class="fa-regular fa-thumbs-up"></i> ${post.likes} J'aime</button>
                        <button class="hover:text-blue-600"><i class="fa-regular fa-comment"></i> Commenter</button>
                    </div>
                </div>
            `).join('');
        }

        // Chargement initial
        setTimeout(() => renderPosts(mockPosts), 1000);