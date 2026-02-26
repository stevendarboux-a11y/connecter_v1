const token = localStorage.getItem("authToken");
const postsContainer = document.getElementById("postsContainer");

if (!token) {
  window.location.href = "index.html";
}

async function fetchUserProfile() {
  // Récupérer le profil de l'utilisateur connecté

  try {
    const response = await fetch("http://localhost:8000/api/user", {
      // Remplacez par l'URL de votre API pour récupérer le profil utilisateur
      method: "GET", // Méthode GET pour récupérer les données
      headers: {
        // Ajouter les en-têtes nécessaires, y compris le token d'authentification
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la récupération du profil utilisateur");
    }
    // Traiter la réponse et afficher les informations de l'utilisateur
    const user = await response.json();
    const userData = user.user;

    // Afficher les initiales de l'utilisateur dans l'avatar
    const initials =
      userData.first_name.charAt(0).toUpperCase() +
      userData.last_name.charAt(0).toUpperCase();
    // Mettre à jour le contenu de l'avatar avec les initiales
    const avatar = document.getElementById("userAvatar");
    avatar.textContent = initials;
  } catch (error) {
    console.error("Erreur:", error);
    alert(
      "Une erreur est survenue lors de la récupération du profil utilisateur.",
    );
  }
}

fetchUserProfile();

async function fetchPosts() {
  // Récupérer les posts de l'utilisateur connecté

  try {
    const response = await fetch("http://localhost:8000/api/posts", {
      // Remplacez par l'URL de votre API pour récupérer les posts
      method: "GET", // Méthode GET pour récupérer les données
      headers: {
        // Ajouter les en-têtes nécessaires, y compris le token d'authentification
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    console.log(response.status);
    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des posts");
    }
    // Traiter la réponse et afficher les posts
    const posts = await response.json();
    console.log(posts);
    // const postsContainer = document.getElementById("postsContainer");
    postsContainer.innerHTML = ""; // Vider le conteneur avant d'ajouter les nouveaux posts
    posts.forEach((post) => {
      const article = document.createElement("article");

      article.className = "bg-[#F5F5F5] border border-white/10 rounded-3xl p-6";
      // Reconstruire le contenu de chaque post en utilisant les données récupérées de l'API
      article.innerHTML = `
      <div class="flex justify-between items-start mb-4">
        <div class="flex gap-4">
          <div class="w-12 h-12 rounded-full bg-black shrink-0 flex items-center justify-center text-white font-bold">
            ${post.user.first_name.charAt(0)}${post.user.last_name.charAt(0)}
          </div>
          <div>
            <a href="#" class="text-black font-bold">
              ${post.user.first_name} ${post.user.last_name}
              <span class="text-black font-normal">• Utilisateur</span>
            </a>
            <p class="text-black text-xs">
              ${new Date(post.created_at).toLocaleDateString("fr-FR")}
            </p>
          </div>
        </div>
        <a href="#" class="text-black">
          <i class="fa-solid fa-ellipsis"></i>
        </a>
      </div>

      <p class="text-black leading-relaxed mb-6">
        ${post.content}
      </p>

      <div class="flex gap-4 border-t border-white/10 pt-4">
        <button class="like-btn flex items-center gap-2 text-sm text-black" data-id="${post.id}">
          <i class="fa-regular fa-heart"></i>
          ${post.likes_count ?? 0} J'aime
        </button>

        <a href="#" class="flex items-center gap-2 text-sm text-black">
          <i class="fa-regular fa-comment"></i>
          ${post.comments_count ?? 0} Commentaires
        </a>
      </div>
    `;
      postsContainer.appendChild(article);
    });
  } catch (error) {
    console.error("Erreur:", error);
    alert("Une erreur est survenue lors de la récupération des posts.");
  }
}

fetchPosts();

postsContainer.addEventListener("click", async (e) => {
  const button = e.target.closest(".like-btn");
  if (!button) return;

  const postId = button.dataset.id;

  try {
    const response = await fetch(
      `http://localhost:8000/api/posts/${postId}/like`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!response.ok) {
      throw new Error("Erreur lors du like");
    }

    await fetchPosts();
  } catch (error) {
    console.error("Erreur:", error);
  }
});
