import { useState, useEffect } from "react";
import {
  FileText,
  Users,
  CheckCircle,
  Clock,
  PlusCircle,
  TrendingUp,
} from "lucide-react";
import { quizzes, results } from "../services/api";

export default function DashboardOverview({ onCreateQuiz }) {
  const [loading, setLoading] = useState(true);
  const [statsData, setStatsData] = useState({
    totalQuizzes: 0,
    totalStudents: 0,
    successRate: 0,
    activeQuizzes: 0,
  });
  const [recentQuizzes, setRecentQuizzes] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [quizzesList, resultsList] = await Promise.all([
        quizzes.getAll(),
        results.getAll(),
      ]);

      // Calculate Stats
      const totalQuizzes = quizzesList.length;

      // Count unique students from results
      const uniqueStudents = new Set(resultsList.map((r) => r.user_id)).size;

      // Average score
      const totalScore = resultsList.reduce((acc, r) => acc + r.score, 0);
      const successRate =
        resultsList.length > 0
          ? Math.round(totalScore / resultsList.length)
          : 0;

      setStatsData({
        totalQuizzes,
        totalStudents: uniqueStudents,
        successRate,
        activeQuizzes: totalQuizzes, // Simplified for MVP
      });

      // Process Recent Quizzes
      // We need to aggregate results per quiz to get participants and avg score
      const quizStats = {};
      resultsList.forEach((r) => {
        if (!quizStats[r.quiz_id]) {
          quizStats[r.quiz_id] = { participants: 0, totalScore: 0 };
        }
        quizStats[r.quiz_id].participants++;
        quizStats[r.quiz_id].totalScore += r.score;
      });

      const recent = quizzesList
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5)
        .map((q) => {
          const stats = quizStats[q.id] || { participants: 0, totalScore: 0 };
          const avgScore =
            stats.participants > 0
              ? Math.round(stats.totalScore / stats.participants)
              : 0;
          return {
            id: q.id,
            title: q.title,
            module: q.module,
            group: q.group_name,
            date: new Date(q.created_at).toLocaleDateString(),
            participants: stats.participants,
            avgScore,
          };
        });

      setRecentQuizzes(recent);
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: "Quiz Actifs",
      value: statsData.totalQuizzes,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      change: "Total",
    },
    {
      title: "Étudiants (Participants)",
      value: statsData.totalStudents,
      icon: Users,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      change: "Uniques",
    },
    {
      title: "Score Moyen Global",
      value: `${statsData.successRate}%`,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
      change: "Moyenne",
    },
    {
      title: "Quiz Récents",
      value: recentQuizzes.length,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      change: "Derniers ajoutés",
    },
  ];

  if (loading)
    return (
      <div className="p-8 text-center">Chargement du tableau de bord...</div>
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-800 text-xl font-semibold">
            Vue d'ensemble
          </h2>
          <p className="text-gray-600 mt-1">
            Statistiques et activités récentes
          </p>
        </div>
        <button
          onClick={onCreateQuiz}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium shadow hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 transition-all duration-150"
        >
          <PlusCircle className="w-4 h-4" />
          Nouveau Quiz
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white rounded-xl p-5 shadow hover:shadow-md transition-shadow flex justify-between items-start"
            >
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {stat.value}
                </h3>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
              <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Quizzes */}
      <div className="bg-white rounded-xl shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Quiz Récents</h3>
          <button variant="ghost" size="sm" className="text-emerald-600">
            Voir tout
          </button>
        </div>

        <div className="space-y-4">
          {recentQuizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-emerald-300 transition-colors"
            >
              <div className="flex-1">
                <h4 className="text-gray-900 font-medium mb-1">{quiz.title}</h4>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>{quiz.module}</span>
                  <span>•</span>
                  <span>{quiz.group}</span>
                  <span>•</span>
                  <span>{quiz.date}</span>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-center">
                  <div className="text-gray-900 font-semibold">
                    {quiz.participants}
                  </div>
                  <div className="text-gray-500 text-xs">Participants</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center space-x-1">
                    <span className="text-gray-900 font-semibold">
                      {quiz.avgScore}%
                    </span>
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-gray-500 text-xs">Score moyen</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
