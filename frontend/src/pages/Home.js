import { useState } from "react";
import  DashboardOverview  from "../components/overview";
import  QuizList  from "../components/QuizList";
import  CreateQuiz  from "../components/CreateQuiz";
import  QuizResults  from "../components/QuizResults";
import  DashboardSidebar  from "../components/Sidebar";
import  DashboardHeader  from "../components/Headerdashboard";

export default function ProfessorDashboard() {
  const [currentView, setCurrentView] = useState("overview");
  const [selectedQuizId, setSelectedQuizId] = useState(null);

  const handleEditQuiz = (quizId) => {
    setSelectedQuizId(quizId);
    setCurrentView("create");
  };

  const handleViewResults = (quizId) => {
    setSelectedQuizId(quizId);
    setCurrentView("results");
  };

  const handleCreateNew = () => {
    setSelectedQuizId(null);
    setCurrentView("create");
  };

  const renderContent = () => {
    switch (currentView) {
      case "overview": // Fixed case sensitivity matching Sidebar ids
      case "Dashboard": // Keep for backward compatibility if needed
        return <DashboardOverview onCreateQuiz={handleCreateNew} />;

      case "quizzes":
        return <QuizList 
          onEditQuiz={handleEditQuiz} 
          onViewResults={handleViewResults} 
          onCreateNew={handleCreateNew} 
        />;
      case "create":
        return <CreateQuiz 
          quizId={selectedQuizId} 
          onBack={() => {
            setSelectedQuizId(null);
            setCurrentView("quizzes");
          }} 
        />;
      case "results":
        return <QuizResults 
          quizId={selectedQuizId} 
          onBack={() => {
            setSelectedQuizId(null);
            setCurrentView("quizzes");
          }} 
        />;
      default:
        return <DashboardOverview onCreateQuiz={handleCreateNew} />;
    }
  };
  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6">{renderContent()}</main>
      </div>
    </div>
  );
}
