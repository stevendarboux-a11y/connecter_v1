const token = localStorage.getItem("authToken");
const postsContainer = document.getElementById("postsContainer");

if (!token) {
  window.location.href = "index.html";
}

async function fetchUserProfile() {
  // Récupérer le profil de l'utilisateur connecté
  try {
    const response = await fetch("http://localhost/api/user", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la récupération du profil utilisateur");
    }

    const user = await response.json();
    const userData = user.user;

    const initials =
      userData.first_name.charAt(0).toUpperCase() +
      userData.last_name.charAt(0).toUpperCase();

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
  try {
    const response = await fetch("http://localhost/api/posts", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    console.log(response.status);

    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des posts");
    }

    const posts = await response.json();
    console.log(posts);

    postsContainer.innerHTML = "";

    posts.forEach((post) => {
      const article = document.createElement("article");
      article.className = "bg-[#F5F5F5] border border-white/10 rounded-3xl p-6";

      article.innerHTML = `
        <div class="flex justify-between items-start mb-4">
          <div class="flex gap-4">
            <div class="w-12 h-12 rounded-full bg-black shrink-0 flex items-center justify-center text-white font-bold">
              ${post.user.first_name.charAt(0)}${post.user.last_name.charAt(0)}
            </div>
            <div>
              <p class="text-black font-bold">
                ${post.user.first_name} ${post.user.last_name}
                <span class="text-black font-normal">• Utilisateur</span>
              </p>
              <p class="text-black text-xs">
                ${timeAgo(post.created_at)}
              </p>
            </div>
          </div>
          <i class="fa-solid fa-ellipsis text-black"></i>
        </div>

        <p class="text-black leading-relaxed mb-6">
          ${post.content}
        </p>

        <div class="flex gap-6 border-t border-white/10 pt-4">
          <button 
            class="like-btn flex items-center gap-2 text-sm text-black"
            data-id="${post.id}"
            data-liked="${post.liked_by_user}"
          >
            <i class="${post.liked_by_user ? "fa-solid" : "fa-regular"
        } fa-heart"></i>
            ${post.likes_count ?? 0} J'aime
          </button>

          <button 
            class="comment-toggle flex items-center gap-2 text-sm text-black"
            data-id="${post.id}"
            data-count="${post.comments_count ?? 0}"
            id="comment-count-${post.id}"
          >
            <i class="fa-regular fa-comment"></i>
            ${post.comments_count ?? 0} Commentaires
          </button>
        </div>

        <div 
          class="comments-section hidden mt-4 border-t pt-4"
          id="comments-${post.id}"
        ></div>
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
  console.log("CLICK", e.target);

  const likeBtn = e.target.closest(".like-btn");
  if (likeBtn) {
    const postId = likeBtn.dataset.id;
    const liked = likeBtn.dataset.liked === "true";

    try {
      const response = await fetch(
        `http://localhost/api/posts/${postId}/like`,
        {
          method: liked ? "DELETE" : "POST",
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

    return;
  }

  const commentBtn = e.target.closest(".comment-toggle");
  if (commentBtn) {
    const postId = commentBtn.dataset.id;
    const section = document.getElementById(`comments-${postId}`);

    section.classList.toggle("hidden");

    if (!section.dataset.loaded) {
      await loadComments(postId);
      section.dataset.loaded = "true";
    }

    return;
  }
});

async function loadComments(postId) {
  try {
    const response = await fetch(`http://localhost/api/posts/${postId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la récupération des commentaires");
    }

    const post = await response.json();
    const comments = post.comments || [];

    const section = document.getElementById(`comments-${postId}`);
    section.innerHTML = "";

    const commentsContainer = document.createElement("div");
    commentsContainer.className = "comments-list h-64 overflow-y-auto pr-2";

    comments.forEach((comment) => {
      const div = document.createElement("div");
      div.className = "flex items-start gap-4 mb-4";

      div.innerHTML = `
        <div class="w-10 h-10 rounded-full bg-black shrink-0 flex items-center justify-center text-white font-bold">
          ${comment.user.first_name.charAt(0)}${comment.user.last_name.charAt(0)}
        </div>
        <div>
          <p class="text-black font-bold">
            ${comment.user.first_name} ${comment.user.last_name}
          </p>
          <p class="text-black text-xs">
            ${timeAgo(comment.created_at)}
          </p>
          <p class="text-black mt-1">
            ${comment.content}
          </p>
        </div>
      `;

      commentsContainer.appendChild(div);
    });

    section.appendChild(commentsContainer);

    const formDiv = document.createElement("div");
    formDiv.className = "flex gap-2 mt-4";

    formDiv.innerHTML = `
      <textarea 
        class="flex-1 border rounded-xl px-4 py-2 text-sm resize-none bg-white/80 text-black focus:outline-none focus:ring-0 focus:border-gray-300"
        rows="1"
        placeholder="Ajouter un commentaire..."
      ></textarea>

      <button class="bg-black text-white px-4 rounded-xl text-sm">
        Ajouter
      </button>
    `;

    section.appendChild(formDiv);

    const textarea = formDiv.querySelector("textarea");
    const button = formDiv.querySelector("button");

    button.addEventListener("click", async () => {
      const content = textarea.value.trim();
      if (!content) return;

      try {
        const response = await fetch(
          `http://localhost/api/posts/${postId}/comments`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ content }),
          },
        );

        if (!response.ok) {
          throw new Error("Erreur lors de l'ajout du commentaire");
        }

        const data = await response.json();
        const newComment = data.comment;

        const div = document.createElement("div");
        div.className = "flex items-start gap-4 mb-4";

        div.innerHTML = `
          <div class="w-10 h-10 rounded-full bg-black shrink-0 flex items-center justify-center text-white font-bold">
            ${newComment.user.first_name.charAt(0)}${newComment.user.last_name.charAt(0)}
          </div>
          <div>
            <p class="text-black font-bold">
              ${newComment.user.first_name} ${newComment.user.last_name}
            </p>
            <p class="text-black text-xs">
              ${timeAgo(newComment.created_at)}
            </p>
            <p class="text-black mt-1">
              ${newComment.content}
            </p>
          </div>
        `;

        commentsContainer.appendChild(div);

        const counterBtn = document.getElementById(`comment-count-${postId}`);

        if (counterBtn) {
          const currentText = counterBtn.textContent;
          const match = currentText.match(/\d+/);

          if (match) {
            const newCount = parseInt(match[0]) + 1;
            counterBtn.innerHTML = `
              <i class="fa-regular fa-comment"></i>
              ${newCount} Commentaires
            `;
          }
        }

        textarea.value = "";
      } catch (error) {
        console.error("Erreur:", error);
      }
    });
  } catch (error) {
    console.error("Erreur:", error);
    alert("Une erreur est survenue lors de la récupération des commentaires.");
  }
}
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const searchTrigger = document.getElementById('search-trigger');
const mobileSearch = document.getElementById('mobile-search-bar');
const sidebarLinks = document.querySelectorAll('.sidebar-item'); // On récupère tous les liens

// Ouvrir le menu
menuBtn.addEventListener('click', () => {
  sidebar.classList.remove('-translate-x-full');
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden'; // Empêche le scroll du fond
});

// Fonction pour fermer le menu
const closeMenu = () => {
  sidebar.classList.add('-translate-x-full');
  overlay.classList.add('hidden');
  document.body.style.overflow = 'auto'; // Réactive le scroll
};

closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

// Fermer le menu automatiquement quand on clique sur un lien (très important sur mobile)
sidebarLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Afficher/Cacher la barre de recherche mobile
searchTrigger.addEventListener('click', () => {
  mobileSearch.classList.toggle('hidden');
  if (!mobileSearch.classList.contains('hidden')) {
    mobileSearch.querySelector('input').focus(); // Met le focus sur l'input direct
  }
});

const postBtn = document.getElementById("post-btn");

postBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openPostModal();
});
