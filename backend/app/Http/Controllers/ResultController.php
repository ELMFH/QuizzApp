<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Result;
use App\Models\Quiz;
use App\Models\User;
use App\Models\Professeur;

class ResultController extends Controller
{
    public function store(Request $request, $quizId)
    {
        $user = $request->user();

        if (!($user instanceof User)) {
            return response()->json(['error' => 'Only students can submit results'], 403);
        }

        $request->validate([
            'answers' => 'required|array',
        ]);

        $quiz = Quiz::with('questions')->findOrFail($quizId);
        $questions = $quiz->questions;
        $userAnswers = $request->answers;

        $score = 0;
        $total = $questions->count();

        foreach ($questions as $index => $question) {
            if (isset($userAnswers[$index]) && $userAnswers[$index] == $question->correct_answer) {
                $score++;
            }
        }

        // Percentage or raw score? Frontend expects... let's save raw count and frontend can calc percentage,
        // OR save percentage. The migration has 'score' as integer. Let's assume percentage for now or raw.
        // Let's save percentage (0-100).
        $percentage = $total > 0 ? round(($score / $total) * 100) : 0;

        $result = Result::create([
            'user_id' => $user->id,
            'quiz_id' => $quiz->id,
            'score' => $percentage,
            'answers' => $userAnswers,
        ]);

        // Get correct answers to return to frontend for review
        $correctAnswers = $questions->map(function ($q) {
            return $q->correct_answer;
        });

        return response()->json([
            'message' => 'Quiz submitted successfully',
            'score' => $percentage,
            'correct_count' => $score,
            'total' => $total,
            'correct_answers' => $correctAnswers
        ], 201);
    }

    public function index(Request $request)
    {
        $user = $request->user();

        if ($user instanceof User) {
            $results = Result::where('user_id', $user->id)->with('quiz')->get();
            return response()->json($results);
        } elseif ($user instanceof Professeur) {
            // Professor can see all results for their quizzes?
            // Complex query: Results where quiz.professor_id = user.id
            $results = Result::whereHas('quiz', function ($q) use ($user) {
                $q->where('professor_id', $user->id);
            })->with(['quiz', 'user'])->get();
            return response()->json($results);
        }

        return response()->json(['error' => 'Unauthorized'], 403);
    }
}
