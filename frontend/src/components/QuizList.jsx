import { useState, useEffect } from "react";
import {
  Search,
  MoreVertical,
  Edit,
  Trash2,
  BarChart,
  PlusCircle,
  Clock,
  Users,
} from "lucide-react";
import { quizzes as quizApi } from "../services/api";

export default function QuizList({ onEditQuiz, onViewResults, onCreateNew }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteQuizId, setDeleteQuizId] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const data = await quizApi.getAll();
      // Transform data to match UI expectations if needed
      const formattedQuizzes = data.map((q) => ({
        ...q,
        questions: q.questions ? q.questions.length : 0,
        participants: 0, // Placeholder as backend doesn't send this yet
        status: "active", // Placeholder
        createdAt: new Date(q.created_at).toLocaleDateString(),
      }));
      setQuizzes(formattedQuizzes);
    } catch (err) {
      console.error("Failed to fetch quizzes", err);
      setError("Impossible de charger les quiz.");
    } finally {
      setLoading(false);
    }
  };

  const [activeDropdownId, setActiveDropdownId] = useState(null);

  const toggleDropdown = (id) => {
    setActiveDropdownId(activeDropdownId === id ? null : id);
  };

  const filteredQuizzes = quizzes.filter(
    (quiz) =>
      quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.module.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.group_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (quizId) => {
    setDeleteQuizId(quizId);
  };

  const confirmDelete = async () => {
    try {
      await quizApi.delete(deleteQuizId);
      setQuizzes(quizzes.filter((q) => q.id !== deleteQuizId));
      setDeleteQuizId(null);
    } catch (err) {
      console.error("Failed to delete quiz", err);
      alert("Erreur lors de la suppression du quiz.");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return (
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
            Actif
          </span>
        );
      case "completed":
        return (
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
            Terminé
          </span>
        );
      case "draft":
        return (
          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
            Brouillon
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-800 text-xl font-semibold">Mes Quiz</h2>
          <p className="text-gray-600 mt-1">Gérez vos quiz et QCM</p>
        </div>
        <button
          onClick={onCreateNew}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded flex items-center"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          Créer un Quiz
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Rechercher un quiz par titre, module ou groupe..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full border border-gray-300 rounded px-10 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {/* Quiz Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredQuizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  {getStatusBadge(quiz.status)}
                  <span className="text-sm text-gray-500">
                    {quiz.createdAt}
                  </span>
                </div>
                <h3 className="text-gray-900 font-semibold">{quiz.title}</h3>
              </div>
              {/* Dropdown */}
              <div className="relative">
                <button
                  className="p-1 rounded hover:bg-gray-100"
                  onClick={() => toggleDropdown(quiz.id)}
                >
                  <MoreVertical className="w-5 h-5" />
                </button>
                {/* Dropdown Menu */}
                {activeDropdownId === quiz.id && (
                  <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded shadow-lg z-10">
                    <button
                      onClick={() => {
                        onEditQuiz(quiz.id);
                        setActiveDropdownId(null);
                      }}
                      className="flex items-center px-3 py-2 text-sm w-full hover:bg-gray-100"
                    >
                      <Edit className="w-4 h-4 mr-2" /> Modifier
                    </button>
                    <button
                      onClick={() => {
                        onViewResults(quiz.id);
                        setActiveDropdownId(null);
                      }}
                      className="flex items-center px-3 py-2 text-sm w-full hover:bg-gray-100"
                    >
                      <BarChart className="w-4 h-4 mr-2" /> Voir résultats
                    </button>
                    <button
                      onClick={() => {
                        handleDelete(quiz.id);
                        setActiveDropdownId(null);
                      }}
                      className="flex items-center px-3 py-2 text-sm w-full text-red-600 hover:bg-gray-100"
                    >
                      <Trash2 className="w-4 h-4 mr-2" /> Supprimer
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quiz Details */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-700">
                <span>Module:</span>
                <span>{quiz.module}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-700">
                <span>Groupe:</span>
                <span>{quiz.group_name}</span>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-200">
                <div className="text-center">
                  <Clock className="mx-auto w-4 h-4 text-gray-400" />
                  <div className="text-sm font-semibold text-gray-900">
                    {quiz.duration} min
                  </div>
                  <div className="text-xs text-gray-500">Durée</div>
                </div>
                <div className="text-center">
                  <BarChart className="mx-auto w-4 h-4 text-gray-400" />
                  <div className="text-sm font-semibold text-gray-900">
                    {quiz.questions}
                  </div>
                  <div className="text-xs text-gray-500">Questions</div>
                </div>
                <div className="text-center">
                  <Users className="mx-auto w-4 h-4 text-gray-400" />
                  <div className="text-sm font-semibold text-gray-900">
                    {quiz.participants}
                  </div>
                  <div className="text-xs text-gray-500">Participants</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => onEditQuiz(quiz.id)}
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm flex items-center justify-center hover:bg-gray-100"
                >
                  <Edit className="w-4 h-4 mr-2" /> Modifier
                </button>
                <button
                  onClick={() => onViewResults(quiz.id)}
                  className="flex-1 border border-emerald-600 text-emerald-600 rounded px-3 py-2 text-sm flex items-center justify-center hover:bg-emerald-50"
                >
                  <BarChart className="w-4 h-4 mr-2" /> Résultats
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteQuizId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-xl shadow-lg w-96 p-5">
            <h3 className="text-lg font-semibold mb-2">Supprimer le quiz?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Cette action est irréversible. Le quiz et toutes les données
              associées seront définitivement supprimés.
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setDeleteQuizId(null)}
                className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
              >
                Annuler
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
