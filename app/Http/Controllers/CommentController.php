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
}
