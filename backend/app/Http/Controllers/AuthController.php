<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Professeur;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    // Student Login
    public function loginStudent(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'studentId' => 'required|string',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => 'Validation failed'], 400);
        }

        $user = User::where('matricule', $request->studentId)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['error' => 'Invalid credentials'], 401);
        }

        $token = $user->createToken('student-token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful',
            'token' => $token,
            'user' => $user,
            'role' => 'student'
        ], 200);
    }

    // Professor Login
    public function loginProfessor(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'professorId' => 'required|string',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => 'Validation failed'], 400);
        }

        $prof = Professeur::where('matricule', $request->professorId)->first();

        if (!$prof || !Hash::check($request->password, $prof->password)) {
            return response()->json(['error' => 'Invalid credentials'], 401);
        }

        $token = $prof->createToken('professor-token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful',
            'token' => $token,
            'user' => $prof,
            'role' => 'professor'
        ], 200);
    }

    // Register Student (Helper)
    public function registerStudent(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'matricule' => 'required|string|unique:users',
            'name' => 'required|string',
            'password' => 'required|string',
            'group_name' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 400);
        }

        $user = User::create([
            'matricule' => $request->matricule,
            'name' => $request->name,
            'password' => Hash::make($request->password),
            'group_name' => $request->group_name,
        ]);

        return response()->json(['message' => 'Student registered successfully', 'user' => $user], 201);
    }

    // Register Professor (Helper)
    public function registerProfessor(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'matricule' => 'required|string|unique:professeurs',
            'name' => 'required|string',
            'password' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 400);
        }

        $prof = Professeur::create([
            'matricule' => $request->matricule,
            'name' => $request->name,
            'password' => Hash::make($request->password),
        ]);

        return response()->json(['message' => 'Professor registered successfully', 'user' => $prof], 201);
    }
}
