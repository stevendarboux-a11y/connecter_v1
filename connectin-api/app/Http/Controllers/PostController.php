<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    /**
     * Créer un nouveau post
     * POST /api/posts
     */
    public function store(Request $request)
    {
        // Valider les données
        $validated = $request->validate([
            "content" => "required|string|max:1000",
            "image_path" => "nullable|string|max:255"
        ]);

        // Créer le post
        $post = Post::create([
            "user_id" => auth()->id(),
            "content" => $validated['content'],
            "image_path" => $validated['image_path'] ?? null,
        ]);

        // Charger les relations
        $post->load(['user', 'comments', 'likes']);

        // Retourner la réponse
        return response()->json([
            'message' => 'Post créé avec succès',
            'post' => $post
        ], 201);
    }

    /**
     * Lister tous les posts
     * GET /api/posts
     */
    public function index()
    {
        $userId = auth()->id();

    $posts = Post::with(['user', 'comments.user'])
        ->withCount(['likes', 'comments'])
        ->orderBy('created_at', 'desc')
        ->get()
        ->map(function ($post) use ($userId) {
            $post->liked_by_user = $post->likes()
                ->where('user_id', $userId)
                ->exists();

            return $post;
        });

    return response()->json($posts, 200);
    }

    /**
     * Afficher un post spécifique
     * GET /api/posts/{id}
     */
    public function show($id)
    {
        $post = Post::with(['user', 'comments.user'])
            ->withCount(['likes', 'comments'])
            ->findOrFail($id);

        return response()->json($post, 200);
    }

    /**
     * Modifier un post
     * PUT /api/posts/{id}
     */
    public function update(Request $request, $id)
    {
        // 1. Récupérer le post
        $post = Post::findOrFail($id);

        // 2. Vérifier le propriétaire
        if ($post->user_id !== auth()->id()) {
            return response()->json([
                'message' => 'Vous n\'êtes pas autorisé à modifier ce post'
            ], 403);
        }

        // 3. Valider les données
        $validated = $request->validate([
            "content" => "required|string|max:1000",
            "image_path" => "nullable|string|max:255"
        ]);

        // 4. Mettre à jour
        $post->update($validated);

        // 5. Charger les relations
        $post->load(['user', 'comments.user']);

        // 6. Retourner le post modifié
        return response()->json([
            'message' => 'Post modifié avec succès',
            'post' => $post
        ], 200);
    }

    /**
     * Supprimer un post
     * DELETE /api/posts/{id}
     */
    public function destroy($id)
    {
        // 1. Récupérer le post
        $post = Post::findOrFail($id);

        // 2. Vérifier le propriétaire
        if ($post->user_id !== auth()->id()) {
            return response()->json([
                'message' => 'Vous n\'êtes pas autorisé à supprimer ce post'
            ], 403);
        }

        // 3. Supprimer le post
        $post->delete();

        // 4. Retourner confirmation
        return response()->json([
            'message' => 'Post supprimé avec succès'
        ], 200);
    }

    public function myPosts(Request $request)
{
    $userId = auth()->id();

    $posts = Post::with(['user', 'comments.user'])
        ->withCount(['likes', 'comments'])
        ->where('user_id', $userId)
        ->orderBy('created_at', 'desc')
        ->get()
        ->map(function ($post) use ($userId) {

            $post->liked_by_user = $post->likes()
                ->where('user_id', $userId)
                ->exists();

            return $post;
        });

    return response()->json($posts, 200);
}
}
