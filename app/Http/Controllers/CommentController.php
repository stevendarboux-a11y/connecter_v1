<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CommentController extends Controller
{
    /**
     * Lister les commentaires d'un post
     * GET /posts/{id}/comments
     */
    public function index($postId)  // ← La méthode
    {
        // Récupérer les commentaires du post
        $comments = Comment::where('post_id', $postId)
            ->with('user')
            ->orderBy('created_at', 'desc')
            ->get();

        // Retourner en JSON
        return response()->json($comments, 200);
    }

    public function store(Request $request, $postId)
{
    // 1. Valider
    $validated = $request->validate([
        'content' => 'required|string|max:1000'
    ]);

    // 2. Créer le commentaire
    $comment = Comment::create([
        'post_id' => $postId,
        'user_id' => auth()->id(),
        'content' => $validated['content'],
    ]);

    // 3. Charger l'auteur
    $comment->load('user');

    // 4. Retourner
    return response()->json([
        'message' => 'Commentaire ajouté avec succès',
        'comment' => $comment
    ], 201);
}
}
