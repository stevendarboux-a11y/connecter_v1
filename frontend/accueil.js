const token = localStorage.getItem("authToken");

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
    console.log(posts); // Affichez les posts dans la console pour le moment
  } catch (error) {
    console.error("Erreur:", error);
    alert("Une erreur est survenue lors de la récupération des posts.");
  }
}

fetchPosts();
