<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PostController extends Controller
{
   public function store(Request $request)
{
    $validated = $request->validate([
        "content" => "required|string|max:1000",
        "image_path" => "nullable|string|max:255"
    ]);
            // créer le post
    $post = Post::create([
        "user_id" => auth()->id(),
        "content" => $validated['content'],
        "image_path" => $validated['image_path'] ?? null,
    ]);

    $post->load(['user','comments','likes']);
         // TODO: Ajouter la ligne return response()->json()
    return response()->json([
        'message' => 'Post créé avec succès',
        'post' => $post
    ], 201);
}
   public function index(){

     $posts = Post::with(['user','comments.user'])
       ->withCount(['likes','comments'])
       ->orderBy('created_at','desc')
       ->get();
    return response()->json($posts, 200);
   }

   public function show($id){

    $post = Post::with(['user','comments.user'])
      ->withCount(['likes','comments'])
      ->findOrFail($id);
    return response()->json($post,200);
   }


}
