function openPostModal() {
  if (document.getElementById("post-modal-overlay")) return;

  const overlay = document.createElement("div");

  overlay.id = "post-modal-overlay";

  overlay.className =
    "fixed inset-0 bg-black/50 flex items-center justify-center z-50";

  document.body.appendChild(overlay);

  const modal = document.createElement("div");
  modal.className = "bg-white rounded-2xl p-6 w-full max-w-lg";

  overlay.appendChild(modal);

  const title = document.createElement("h2");
  title.textContent = "Créer un post";
  title.className = "text-black text-xl font-bold mb-4";

  modal.appendChild(title);

  const textarea = document.createElement("textarea");
  textarea.className =
    "w-full border rounded-xl p-3 text-black resize-none focus:outline-none";
  textarea.rows = 4;
  textarea.placeholder = "Écris ton post ici...";

  modal.appendChild(textarea);

  const buttonsContainer = document.createElement("div");
  buttonsContainer.className = "flex justify-end gap-3 mt-4";

  modal.appendChild(buttonsContainer);

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Annuler";
  cancelBtn.className =
    "px-4 py-2 rounded-xl border text-black hover:bg-gray-100";

  buttonsContainer.appendChild(cancelBtn);

  const submitBtn = document.createElement("button");
  submitBtn.textContent = "Publier";
  submitBtn.className =
    "px-4 py-2 rounded-xl bg-black text-white hover:opacity-80";

  buttonsContainer.appendChild(submitBtn);

  cancelBtn.addEventListener("click", () => {
    overlay.remove();
  });

  submitBtn.addEventListener("click", async () => {
    const content = textarea.value.trim();

    if (!content) return;

    const token = localStorage.getItem("authToken");

    try {
      const response = await fetch("http://localhost:8000/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la création du post");
      }

      overlay.remove();

      // Rafraîchir la page pour voir le nouveau post
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.remove();
    }
  });
}
