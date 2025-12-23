import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { auth } from "../services/api";

export default function DashboardHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.logout();
    navigate("/");
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Welcome */}
        <div>
          <h1 className="text-gray-800 text-lg font-semibold">Bienvenue</h1>
          <p className="text-sm text-gray-500">
            Gérez vos quiz et suivez les résultats de vos étudiants
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Déconnexion
        </button>
      </div>
    </header>
  );
}
