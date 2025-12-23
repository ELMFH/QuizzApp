import { useState, useEffect } from "react";
import { ArrowLeft, Download, TrendingUp, TrendingDown, Users, Award } from "lucide-react";
import { quizzes, results } from "../services/api";

export default function QuizResults({ quizId, onBack }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [quizInfo, setQuizInfo] = useState(null);
  const [stats, setStats] = useState({
    totalParticipants: 0,
    averageScore: 0,
    highestScore: 0,
    lowestScore: 0,
    passRate: 0,
  });
  const [questionStats, setQuestionStats] = useState([]);
  const [studentResults, setStudentResults] = useState([]);

  useEffect(() => {
    if (quizId) {
      fetchData();
    }
  }, [quizId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      // Fetch Quiz Details
      const quizData = await quizzes.getById(quizId);
      
      // Fetch All Results (Professor sees all)
      const allResults = await results.getAll();
      
      // Filter results for this quiz
      const quizResults = allResults.filter(r => r.quiz_id === parseInt(quizId));

      // Process Data
      processResults(quizData, quizResults);

    } catch (err) {
      console.error("Failed to fetch results", err);
      setError("Impossible de charger les résultats.");
    } finally {
      setLoading(false);
    }
  };

  const processResults = (quiz, resultsList) => {
    // Basic Info
    setQuizInfo({
      title: quiz.title,
      module: quiz.module,
      group: quiz.group_name,
      date: new Date(quiz.created_at).toLocaleDateString(),
      totalQuestions: quiz.questions.length,
    });

    if (resultsList.length === 0) {
      setStats({
        totalParticipants: 0,
        averageScore: 0,
        highestScore: 0,
        lowestScore: 0,
        passRate: 0,
      });
      setStudentResults([]);
      setQuestionStats([]);
      return;
    }

    // Stats
    const scores = resultsList.map(r => r.score);
    const totalParticipants = scores.length;
    const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / totalParticipants);
    const highestScore = Math.max(...scores);
    const lowestScore = Math.min(...scores);
    const passCount = scores.filter(s => s >= 60).length; // Assuming 60 is pass
    const passRate = Math.round((passCount / totalParticipants) * 100);

    setStats({
      totalParticipants,
      averageScore,
      highestScore,
      lowestScore,
      passRate,
    });

    // Student Results List
    const formattedResults = resultsList.map(r => {
      // Calculate correct answers count based on score % and total questions
      // score = (correct / total) * 100 => correct = (score * total) / 100
      const correctCount = Math.round((r.score * quiz.questions.length) / 100);
      
      let status = "poor";
      if (r.score >= 90) status = "excellent";
      else if (r.score >= 70) status = "good";
      else if (r.score >= 50) status = "average";

      return {
        id: r.id,
        name: r.user ? r.user.name : "Étudiant inconnu", // result.user is populated by backend
        score: r.score,
        correctAnswers: correctCount,
        time: "-", // Time taken not stored in MVP result table
        status
      };
    });
    setStudentResults(formattedResults);

    // Question Stats
    // We need to re-grade each question to find correct rate
    // quiz.questions has correct_answer (hidden for students, but visible for professor)
    // result.answers is array of indices
    if (quiz.questions && quiz.questions.length > 0) {
      const qStats = quiz.questions.map((q, qIdx) => {
        let correctCount = 0;
        resultsList.forEach(r => {
          // r.answers is JSON array of indices
          // Check if r.answers[qIdx] == q.correct_answer
          // Note: r.answers might be object or array depending on PHP json cast
          const answer = r.answers[qIdx]; 
          if (answer !== undefined && answer === q.correct_answer) {
            correctCount++;
          }
        });
        
        return {
          question: `Question ${qIdx + 1}: ${q.text.substring(0, 50)}...`,
          correctRate: Math.round((correctCount / totalParticipants) * 100),
          avgTime: "-" // Not tracking time per question
        };
      });
      setQuestionStats(qStats);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "excellent":
        return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Excellent</span>;
      case "good":
        return <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">Bien</span>;
      case "average":
        return <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs">Moyen</span>;
      case "poor":
        return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">Faible</span>;
      default:
        return null;
    }
  };

  if (!quizId) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-600 mb-4">Veuillez sélectionner un quiz pour voir les résultats.</p>
        <button onClick={onBack} className="bg-emerald-600 text-white px-4 py-2 rounded">Retour</button>
      </div>
    );
  }

  if (loading) return <div className="p-8 text-center">Chargement des résultats...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!quizInfo) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 rounded hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-gray-800 text-xl font-semibold">Résultats du Quiz</h2>
            <p className="text-gray-600 mt-1">{quizInfo.title}</p>
          </div>
        </div>
        <button className="flex items-center px-4 py-2 border border-emerald-600 text-emerald-600 rounded hover:bg-emerald-50">
          <Download className="w-4 h-4 mr-2" />
          Exporter
        </button>
      </div>

      {/* Quiz Info */}
      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-xl p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <p className="text-sm text-emerald-700">Module</p>
          <p className="text-emerald-900 mt-1">{quizInfo.module}</p>
        </div>
        <div>
          <p className="text-sm text-emerald-700">Groupe</p>
          <p className="text-emerald-900 mt-1">{quizInfo.group}</p>
        </div>
        <div>
          <p className="text-sm text-emerald-700">Date</p>
          <p className="text-emerald-900 mt-1">{quizInfo.date}</p>
        </div>
        <div>
          <p className="text-sm text-emerald-700">Questions</p>
          <p className="text-emerald-900 mt-1">{quizInfo.totalQuestions}</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
          <Users className="w-5 h-5 text-blue-600 mb-2" />
          <h3 className="text-gray-900 font-semibold">{stats.totalParticipants}</h3>
          <p className="text-sm text-gray-600">Participants</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
          <TrendingUp className="w-5 h-5 text-emerald-600 mb-2" />
          <h3 className="text-gray-900 font-semibold">{stats.averageScore}%</h3>
          <p className="text-sm text-gray-600">Score moyen</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
          <Award className="w-5 h-5 text-yellow-600 mb-2" />
          <h3 className="text-gray-900 font-semibold">{stats.highestScore}%</h3>
          <p className="text-sm text-gray-600">Meilleur score</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
          <TrendingDown className="w-5 h-5 text-red-600 mb-2" />
          <h3 className="text-gray-900 font-semibold">{stats.lowestScore}%</h3>
          <p className="text-sm text-gray-600">Score le plus bas</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex flex-col items-center">
          <TrendingUp className="w-5 h-5 text-green-600 mb-2" />
          <h3 className="text-gray-900 font-semibold">{stats.passRate}%</h3>
          <p className="text-sm text-gray-600">Taux de réussite</p>
        </div>
      </div>

      {/* Question Statistics */}
      <div className="bg-white p-4 rounded-xl shadow space-y-4">
        <h3 className="text-gray-800 font-semibold mb-2">Statistiques par Question</h3>
        {questionStats.map((stat, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center justify-between text-sm text-gray-700">
              <p>{stat.question}</p>
              <div className="flex items-center space-x-2 text-gray-600">
                <span>{stat.correctRate}% correct</span>
                <span>•</span>
                <span>{stat.avgTime}s moy.</span>
              </div>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600"
                style={{ width: `${stat.correctRate}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Student Results Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Étudiant</th>
              <th className="px-4 py-2 text-center">Score</th>
              <th className="px-4 py-2 text-center">Réponses Correctes</th>
              <th className="px-4 py-2 text-center">Temps (min)</th>
              <th className="px-4 py-2 text-center">Statut</th>
            </tr>
          </thead>
          <tbody>
            {studentResults.map((student) => (
              <tr key={student.id} className="border-b">
                <td className="px-4 py-2 text-gray-900">{student.name}</td>
                <td className="px-4 py-2 text-center text-gray-900">{student.score}%</td>
                <td className="px-4 py-2 text-center text-gray-700">
                  {student.correctAnswers}/{quizInfo.totalQuestions}
                </td>
                <td className="px-4 py-2 text-center text-gray-700">{student.time}</td>
                <td className="px-4 py-2 text-center">{getStatusBadge(student.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
