<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Quiz;
use App\Models\Question;
use App\Models\Professeur;
use App\Models\User;
use Illuminate\Support\Facades\Validator;

class QuizController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user instanceof User) {
            // Student: Filter by group and module
            $quizzes = Quiz::where('group_name', $user->group_name)
                // ->where('module', $user->module_name) // Optional: strict filtering
                ->with([
                    'questions' => function ($q) {
                        $q->select('id', 'quiz_id', 'text', 'choices'); // Hide correct_answer
                    }
                ])
                ->get();

            // Append completion status? (Advanced)
            // For MVP, just return quizzes
            return response()->json($quizzes);
        } elseif ($user instanceof Professeur) {
            // Professor: Show own quizzes
            $quizzes = Quiz::where('professor_id', $user->id)
                ->with('questions')
                ->get();
            return response()->json($quizzes);
        }

        return response()->json(['error' => 'Unauthorized'], 403);
    }

    public function store(Request $request)
    {
        $user = $request->user();

        if (!($user instanceof Professeur)) {
            return response()->json(['error' => 'Only professors can create quizzes'], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'module' => 'required|string',
            'group' => 'required|string', // frontend sends 'group'
            'duration' => 'required|integer',
            'questions' => 'required|array',
            'questions.*.text' => 'required|string',
            'questions.*.choices' => 'required|array|min:2',
            'questions.*.correctAnswer' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 400);
        }

        $quiz = Quiz::create([
            'professor_id' => $user->id,
            'title' => $request->title,
            'module' => $request->module,
            'group_name' => $request->group, // Map 'group' to 'group_name'
            'duration' => $request->duration,
        ]);

        foreach ($request->questions as $q) {
            Question::create([
                'quiz_id' => $quiz->id,
                'text' => $q['text'],
                'choices' => $q['choices'],
                'correct_answer' => $q['correctAnswer'],
            ]);
        }

        return response()->json(['message' => 'Quiz created successfully', 'quiz' => $quiz], 201);
    }

    public function show(Request $request, $id)
    {
        $user = $request->user();
        $quiz = Quiz::with('questions')->find($id);

        if (!$quiz) {
            return response()->json(['error' => 'Quiz not found'], 404);
        }

        if ($user instanceof User) {
            // Hide correct answers for students
            $quiz->questions->makeHidden('correct_answer');
        }

        return response()->json($quiz);
    }

    public function update(Request $request, $id)
    {
        $user = $request->user();
        $quiz = Quiz::find($id);

        if (!$quiz) {
            return response()->json(['error' => 'Quiz not found'], 404);
        }

        if ($user->id !== $quiz->professor_id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'module' => 'required|string',
            'group' => 'required|string',
            'duration' => 'required|integer',
            'questions' => 'required|array',
            'questions.*.text' => 'required|string',
            'questions.*.choices' => 'required|array|min:2',
            'questions.*.correctAnswer' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => $validator->errors()], 400);
        }

        $quiz->update([
            'title' => $request->title,
            'module' => $request->module,
            'group_name' => $request->group,
            'duration' => $request->duration,
        ]);

        // Simple strategy: delete old questions and create new ones
        $quiz->questions()->delete();

        foreach ($request->questions as $q) {
            Question::create([
                'quiz_id' => $quiz->id,
                'text' => $q['text'],
                'choices' => $q['choices'],
                'correct_answer' => $q['correctAnswer'],
            ]);
        }

        return response()->json(['message' => 'Quiz updated successfully', 'quiz' => $quiz->load('questions')]);
    }

    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $quiz = Quiz::find($id);

        if (!$quiz) {
            return response()->json(['error' => 'Quiz not found'], 404);
        }

        if ($user->id !== $quiz->professor_id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $quiz->delete();

        return response()->json(['message' => 'Quiz deleted successfully']);
    }
}
