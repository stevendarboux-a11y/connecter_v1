<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;


class AuthController extends Controller
{
    public function register(Request $request)
    {
        // Validation des données
        $validated = $request->validate([
            'username' => 'required|string|unique:users,username',
            'email' => 'required|string|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
            'first_name' => 'required|string',
            'last_name' => 'required|string',
        ]);

        // Création de l'utilisateur
        $user = User::create($validated);

        // Création d'un token d'authentification pour l'utilisateur
        $token = $user->createToken('auth_token')->plainTextToken;
        
        // Retourner une réponse avec un token d'authentification
        return response()->json([
            'message' => 'Utilisateur enregistré avec succès',
            'token' => $token,
        ], 201);
    }
}
