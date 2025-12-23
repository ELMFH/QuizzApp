import { LayoutDashboard, FileText, PlusCircle, BarChart3, GraduationCap } from "lucide-react";

export default function DashboardSidebar({ currentView, onViewChange }) {
  const menuItems = [
    { id: "overview", label: "Vue d'ensemble", icon: LayoutDashboard },
    { id: "quizzes", label: "Mes Quiz", icon: FileText },
    { id: "create", label: "Créer un Quiz", icon: PlusCircle },
    { id: "results", label: "Résultats", icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Logo / Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-600 flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-emerald-700 font-semibold text-lg">Prof Dashboard</h2>
            <p className="text-xs text-gray-500">Gestion des Quiz</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Help / Guide Section */}
      <div className="p-4 border-t border-gray-200">
        <div className="bg-emerald-50 rounded-lg p-4 text-center">
          <p className="text-sm text-emerald-700 font-medium mb-1">Besoin d'aide?</p>
          <p className="text-xs text-gray-600 mb-3">
            Consultez notre guide de création de quiz
          </p>
          <button
            onClick={() => window.open("/guide", "_blank")}
            className="w-full border border-emerald-600 text-emerald-600 rounded-md px-3 py-1 text-sm font-medium hover:bg-emerald-50 transition-colors"
          >
            Guide d'utilisation
          </button>
        </div>
      </div>
    </aside>
  );
}
