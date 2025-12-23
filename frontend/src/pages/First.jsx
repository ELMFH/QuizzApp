import { GraduationCap, BookOpen, ChevronRight, School } from "lucide-react";
import { Link } from "react-router-dom";

export default function First() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-600 p-2 rounded-lg shadow-sm">
              <School className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">QuizManager</span>
          </div>
          <div className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            École d'Ingénieurs
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-emerald-50 rounded-full blur-3xl -z-10 opacity-60 pointer-events-none" />
        
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Plateforme de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Gestion des Quiz</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Une solution complète et intuitive pour l'évaluation des compétences. 
            Choisissez votre portail pour commencer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full px-4">
          {/* Professor Portal */}
          <Link
            to="/login"
            className="group relative bg-white overflow-hidden rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-emerald-200 transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <GraduationCap className="w-48 h-48 text-emerald-600" />
            </div>
            <div className="p-8 sm:p-10 relative z-10">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-300 shadow-sm">
                <GraduationCap className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Espace Professeur</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Créez des évaluations personnalisées, gérez vos classes et analysez les performances détaillées de vos étudiants avec des outils avancés.
              </p>
              <div className="inline-flex items-center text-emerald-700 font-semibold group-hover:translate-x-2 transition-transform">
                Accéder au dashboard <ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </Link>

          {/* Student Portal */}
          <Link
            to="/studentlogin"
            className="group relative bg-white overflow-hidden rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <BookOpen className="w-48 h-48 text-blue-600" />
            </div>
            <div className="p-8 sm:p-10 relative z-10">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-300 shadow-sm">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Espace Étudiant</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Accédez à vos examens, consultez vos résultats en temps réel et suivez votre progression académique module par module.
              </p>
              <div className="inline-flex items-center text-blue-700 font-semibold group-hover:translate-x-2 transition-transform">
                Commencer un quiz <ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm">
          <p>© 2024 École d'Ingénieurs. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-emerald-600 cursor-pointer transition-colors">Confidentialité</span>
            <span className="hover:text-emerald-600 cursor-pointer transition-colors">Conditions</span>
            <span className="hover:text-emerald-600 cursor-pointer transition-colors">Aide</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
