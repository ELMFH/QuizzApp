import { LogOut, User, BookOpen } from "lucide-react";

export default function StudentDashboardHeader({ studentData, onLogout }) {
  // Defensive check for studentData
  if (!studentData) return null;

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left section */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100">
              <BookOpen className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-emerald-700">Espace Étudiant</h1>
              <p className="text-sm text-gray-500">
                {studentData.group_name?.toUpperCase() || "N/A"}
              </p>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-gray-700">
              <User className="w-4 h-4" />
              <span>{studentData.name}</span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center text-gray-600 hover:text-emerald-700 px-3 py-1 rounded-md transition"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
