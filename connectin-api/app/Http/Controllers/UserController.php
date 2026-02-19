<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UserController extends Controller
{
    /**
     * Display the specified resource.
     */
    public function show(Request $request)
    {
        return response()->json($request->user());
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request)
    {
        $user = $request->user();

        // Supprimer l'intégralité des données associées à l'utilisateur
        $user->comments()->forceDelete();
        $user->posts()->forceDelete();
        $user->forceDelete();

        return response()->json([
            'message' => 'Compte et données associées supprimés avec succès'
        ]);
    }
}
