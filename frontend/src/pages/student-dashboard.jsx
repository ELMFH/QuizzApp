import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StudentDashboardHeader from "../components/StudentDashboardHeader";
import AvailableQuizzes from "../components/AvailableQuizzes";
import TakeQuiz from "../components/TakeQuiz";
import QuizResult from "../components/QuizResult";
import { auth, results } from "../services/api";

export default function StudentDashboard() {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState("quizzes"); // "quizzes" | "taking" | "result"
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [quizAttempt, setQuizAttempt] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await auth.me();
        setStudentData(user);
      } catch (error) {
        console.error("Failed to fetch user data", error);
        navigate("/"); // Redirect to login if failed
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    auth.logout();
    navigate("/");
  };

  const handleStartQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setCurrentView("taking");
  };

  const handleSubmitQuiz = async (answers) => {
    if (!selectedQuiz) return;

    try {
      const result = await results.submit(selectedQuiz.id, answers);

      // Patch selectedQuiz with correct answers for the review view
      const updatedQuiz = { ...selectedQuiz };
      if (result.correct_answers) {
        updatedQuiz.questions = updatedQuiz.questions.map((q, index) => ({
          ...q,
          correctAnswer: result.correct_answers[index],
        }));
        setSelectedQuiz(updatedQuiz);
      }

      const attempt = {
        answers,
        score: result.score,
        totalQuestions: result.total,
      };

      setQuizAttempt(attempt);
      setCurrentView("result");
    } catch (error) {
      console.error("Failed to submit quiz", error);
      alert("Erreur lors de la soumission du quiz. Veuillez réessayer.");
    }
  };

  const handleBackToQuizzes = () => {
    setCurrentView("quizzes");
    setSelectedQuiz(null);
    setQuizAttempt(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Chargement...
      </div>
    );
  }

  if (!studentData) {
    return null; // Or redirect handled in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <StudentDashboardHeader
        studentData={studentData}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === "quizzes" && (
          <AvailableQuizzes
            studentData={studentData}
            onStartQuiz={handleStartQuiz}
          />
        )}
        {currentView === "taking" && selectedQuiz && (
          <TakeQuiz
            quiz={selectedQuiz}
            onSubmit={handleSubmitQuiz}
            onCancel={handleBackToQuizzes}
          />
        )}
        {currentView === "result" && selectedQuiz && quizAttempt && (
          <QuizResult
            quiz={selectedQuiz}
            attempt={quizAttempt}
            onBackToQuizzes={handleBackToQuizzes}
          />
        )}
      </main>
    </div>
  );
}
