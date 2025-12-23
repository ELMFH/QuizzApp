import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Trash2, Save, Eye } from "lucide-react";
import { quizzes } from "../services/api";

export default function CreateQuiz({ quizId, onBack }) {
  const [title, setTitle] = useState("");
  const [module, setModule] = useState("");
  const [group, setGroup] = useState("");
  const [duration, setDuration] = useState("");
  const [questions, setQuestions] = useState([
    { id: "1", text: "", choices: ["", "", "", ""], correctAnswer: 0 },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (quizId) {
      fetchQuiz();
    }
  }, [quizId]);

  const fetchQuiz = async () => {
    try {
      setLoading(true);
      const data = await quizzes.getById(quizId);
      setTitle(data.title);
      setModule(data.module);
      setGroup(data.group_name); // Map group_name to group
      setDuration(data.duration);

      // Transform questions if necessary
      if (data.questions && data.questions.length > 0) {
        const formattedQuestions = data.questions.map((q) => ({
          id: q.id,
          text: q.text,
          choices: q.choices,
          correctAnswer: q.correct_answer !== undefined ? q.correct_answer : 0, // Handle potentially hidden or missing field
        }));
        setQuestions(formattedQuestions);
      }
    } catch (err) {
      console.error("Failed to fetch quiz", err);
      setError("Impossible de charger le quiz.");
    } finally {
      setLoading(false);
    }
  };

  const addQuestion = () => {
    const newQuestion = {
      id: Date.now().toString(),
      text: "",
      choices: ["", "", "", ""],
      correctAnswer: 0,
    };
    setQuestions([...questions, newQuestion]);
  };

  const removeQuestion = (id) => {
    if (questions.length > 1)
      setQuestions(questions.filter((q) => q.id !== id));
  };

  const updateQuestion = (id, field, value) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  const updateChoice = (questionId, choiceIndex, value) => {
    setQuestions(
      questions.map((q) =>
        q.id === questionId
          ? {
              ...q,
              choices: q.choices.map((c, i) => (i === choiceIndex ? value : c)),
            }
          : q
      )
    );
  };

  const toggleChoiceCount = (questionId) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === questionId) {
          if (q.choices.length === 3)
            return { ...q, choices: [...q.choices, ""] };
          return { ...q, choices: q.choices.slice(0, 3) };
        }
        return q;
      })
    );
  };

  const handleSave = async () => {
    // Send group as 'group' because backend QuizController maps 'group' to 'group_name'
    // 'group_name' => $request->group

    // Basic validation
    if (!title || !module || !group || !duration) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setLoading(true);
    setError("");

    const quizData = {
      title,
      module,
      group, // Backend expects 'group'
      duration: parseInt(duration),
      questions: questions.map((q) => ({
        text: q.text,
        choices: q.choices,
        correctAnswer: q.correctAnswer,
      })),
    };

    try {
      if (quizId) {
        await quizzes.update(quizId, quizData);
      } else {
        await quizzes.create(quizData);
      }
      onBack();
    } catch (err) {
      console.error("Saving quiz failed", err);
      setError(err.message || "Erreur lors de l'enregistrement du quiz.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && quizId && !title) {
    return <div className="p-8 text-center">Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 rounded hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-gray-800 text-xl font-semibold">
              {quizId ? "Modifier le Quiz" : "Créer un Nouveau Quiz"}
            </h2>
            <p className="text-gray-600 mt-1">
              Configurez votre quiz et ajoutez des questions
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          {error && (
            <div className="text-red-600 text-sm flex items-center mr-4">
              {error}
            </div>
          )}
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
            <Eye className="w-4 h-4 mr-2" /> Aperçu
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className={`flex items-center px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <Save className="w-4 h-4 mr-2" />{" "}
            {loading ? "Enregistrement..." : "Enregistrer"}
          </button>
        </div>
      </div>

      {/* Quiz Info */}
      <div className="bg-white shadow rounded-xl p-4 space-y-4">
        <h3 className="text-gray-800 font-semibold text-lg">
          Informations du Quiz
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-gray-700 text-sm">Titre du Quiz *</label>
            <input
              type="text"
              placeholder="Ex: Algorithmique Avancée - Quiz 3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-gray-700 text-sm">Durée (minutes) *</label>
            <input
              type="number"
              placeholder="60"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-gray-700 text-sm">Module *</label>
            <select
              value={module}
              onChange={(e) => setModule(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">Sélectionner un module</option>
              <option value="algo">Algorithmique</option>
              <option value="prog">Programmation</option>
              <option value="bd">Bases de données</option>
              <option value="reseaux">Réseaux</option>
              <option value="systemes">Systèmes d'exploitation</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-gray-700 text-sm">Groupe Cible *</label>
            <select
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="">Sélectionner un groupe</option>
              <option value="GI1-A">GI1-A</option>
              <option value="GI1-B">GI1-B</option>
              <option value="GI2-A">GI2-A</option>
              <option value="GI2-B">GI2-B</option>
              <option value="GI3-A">GI3-A</option>
              <option value="GI3-B">GI3-B</option>
              <option value="GI3-C">GI3-C</option>
            </select>
          </div>
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-gray-800 font-semibold">
            Questions ({questions.length})
          </h3>
          <button
            onClick={addQuestion}
            className="flex items-center px-3 py-1 border border-emerald-600 text-emerald-600 rounded hover:bg-emerald-50"
          >
            <Plus className="w-4 h-4 mr-2" /> Ajouter une question
          </button>
        </div>

        {questions.map((q, idx) => (
          <div key={q.id} className="bg-white shadow rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs">
                  Question {idx + 1}
                </span>
                <button
                  onClick={() => toggleChoiceCount(q.id)}
                  className="text-sm text-gray-600 hover:underline"
                >
                  {q.choices.length === 3 ? "4 choix" : "3 choix"}
                </button>
              </div>
              {questions.length > 1 && (
                <button
                  onClick={() => removeQuestion(q.id)}
                  className="p-1 text-red-600 rounded hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-gray-700 text-sm">
                Énoncé de la question *
              </label>
              <textarea
                rows={3}
                placeholder="Entrez votre question ici..."
                value={q.text}
                onChange={(e) => updateQuestion(q.id, "text", e.target.value)}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-gray-700 text-sm">
                Choix de réponses *
              </label>
              {q.choices.map((choice, cIdx) => (
                <div key={cIdx} className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name={`correct-${q.id}`}
                    checked={q.correctAnswer === cIdx}
                    onChange={() => updateQuestion(q.id, "correctAnswer", cIdx)}
                    className="w-4 h-4 text-emerald-600"
                  />
                  <input
                    type="text"
                    value={choice}
                    onChange={(e) => updateChoice(q.id, cIdx, e.target.value)}
                    placeholder={`Choix ${String.fromCharCode(65 + cIdx)}`}
                    className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 ${
                      q.correctAnswer === cIdx
                        ? "border-emerald-500 bg-emerald-50"
                        : ""
                    }`}
                  />
                </div>
              ))}
              <p className="text-xs text-gray-500">
                Sélectionnez le cercle à gauche pour indiquer la bonne réponse
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
