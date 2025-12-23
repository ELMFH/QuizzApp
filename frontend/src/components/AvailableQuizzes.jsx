import { useState, useEffect } from "react";
import { Clock, BookOpen, Users, Play, CheckCircle2 } from "lucide-react";
import { quizzes, results } from "../services/api";

export default function AvailableQuizzes({ studentData, onStartQuiz }) {
  const [availableQuizzes, setAvailableQuizzes] = useState([]);
  const [completedQuizzes, setCompletedQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [quizzesData, resultsData] = await Promise.all([
          quizzes.getAll(),
          results.getAll(),
        ]);

        // Filter quizzes by group
        const filteredQuizzes = quizzesData.filter(
          (quiz) =>
            quiz.group_name?.toLowerCase() ===
            studentData?.group_name?.toLowerCase()
        );

        // Identify completed quizzes
        const completedQuizIds = new Set(resultsData.map((r) => r.quiz_id));
        const completed = [];
        const pending = [];

        filteredQuizzes.forEach((quiz) => {
          if (completedQuizIds.has(quiz.id)) {
            // Find the result for this quiz to get the score
            const result = resultsData.find((r) => r.quiz_id === quiz.id);
            completed.push({
              ...quiz,
              score: result.score,
              status: "completed",
            });
          } else {
            pending.push(quiz);
          }
        });

        setAvailableQuizzes(pending);
        setCompletedQuizzes(completed);
      } catch (err) {
        console.error("Failed to fetch data", err);
        setError("Impossible de charger les quiz.");
      } finally {
        setLoading(false);
      }
    };

    if (studentData) {
      fetchData();
    }
  }, [studentData]);

  if (loading) {
    return <div className="text-center py-10">Loading quizzes...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-600">{error}</div>;
  }

  const pendingQuizzes = availableQuizzes;

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h2 className="text-gray-800 text-2xl font-semibold mb-1">Mes Quiz</h2>
        <p className="text-gray-600">
          Bienvenue {studentData?.name}, voici vos quiz disponibles.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Quiz Disponibles</p>
            <p className="text-lg font-semibold text-gray-900">
              {pendingQuizzes.length}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-emerald-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Quiz Complétés</p>
            <p className="text-lg font-semibold text-gray-900">
              {completedQuizzes.length}
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Score Moyen</p>
            <p className="text-lg font-semibold text-gray-900">
              {completedQuizzes.length > 0
                ? Math.round(
                    completedQuizzes.reduce(
                      (acc, q) => acc + (q.score || 0),
                      0
                    ) / completedQuizzes.length
                  )
                : 0}
              %
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Pending Quizzes */}
      {pendingQuizzes.length > 0 && (
        <div>
          <h3 className="text-gray-800 text-xl font-semibold mb-4">
            Quiz à Compléter
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white rounded-xl shadow hover:shadow-lg p-4 flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-base font-medium">{quiz.title}</h4>
                  <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">
                    Nouveau
                  </span>
                </div>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    {quiz.duration} min
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 mr-2 text-gray-400" />
                    {quiz.questions ? quiz.questions.length : "?"} Questions
                  </div>
                </div>
                <button
                  onClick={() => onStartQuiz(quiz)}
                  className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg transition-colors mt-auto"
                >
                  <Play className="w-4 h-4" />
                  <span>Commencer</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Quizzes */}
      {completedQuizzes.length > 0 && (
        <div>
          <h3 className="text-gray-800 text-xl font-semibold mb-4 mt-8">
            Quiz Complétés
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedQuizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-gray-50 rounded-xl border border-gray-200 p-4 flex flex-col justify-between"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-base font-medium text-gray-700">
                    {quiz.title}
                  </h4>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      quiz.score >= 60
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {quiz.score}%
                  </span>
                </div>
                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    {quiz.duration} min
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-2 text-gray-400" />
                    Terminé
                  </div>
                </div>
                <button
                  disabled
                  className="w-full flex items-center justify-center space-x-2 bg-gray-200 text-gray-500 py-2 rounded-lg cursor-not-allowed mt-auto"
                >
                  <span>Déjà fait</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {pendingQuizzes.length === 0 && completedQuizzes.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          Aucun quiz disponible pour le moment.
        </div>
      )}
    </div>
  );
}
