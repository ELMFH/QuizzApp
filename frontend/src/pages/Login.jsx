import { useState } from "react";
import { Lock, User, GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/api";

export function ProfessorLogin() {
  const [professorId, setProfessorId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (professorId && password) {
        const data = await auth.loginProfessor(professorId, password);

        // Save token and user data
        localStorage.setItem("token", data.token);
        localStorage.setItem("user_role", "professor");
        localStorage.setItem("user_data", JSON.stringify(data.user));

        // Redirect to Home page
        navigate("/profdashboard");
      } else {
        setError("Please enter your ID and password");
      }
    } catch (err) {
      console.error("Login failed", err);
      setError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 mb-4">
              <GraduationCap className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-2xl font-semibold text-emerald-700 mb-2">
              Professor Dashboard
            </h1>
            <p className="text-gray-600">Sign in to access your account</p>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-emerald-700 font-medium mb-1">
                Welcome Back
              </h2>
              <p className="text-gray-500 text-sm">
                Enter your credentials to access the dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded text-sm text-center">
                  {error}
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="professorId" className="text-gray-700 text-sm">
                  Professor ID
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="professorId"
                    type="text"
                    placeholder="Enter your professor ID"
                    value={professorId}
                    onChange={(e) => setProfessorId(e.target.value)}
                    className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="password" className="text-gray-700 text-sm">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <a
                  href="/forgot-password"
                  className="text-emerald-600 hover:text-emerald-700 hover:underline"
                >
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-emerald-600 hover:bg-emerald-700 py-2 rounded-lg text-white font-medium transition ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>

            <p className="mt-4 text-center text-sm text-gray-500">
              Need help?{" "}
              <a
                href="/contact"
                className="text-emerald-600 hover:text-emerald-700 hover:underline"
              >
                Contact support
              </a>
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            © 2024 École d'Ingénieurs. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right side - Brand / Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-emerald-600 to-emerald-800 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 text-center max-w-lg text-white">
          <h2 className="text-xl font-semibold mb-3">
            Première école d'ingénieurs privée au Maroc
          </h2>
          <p className="text-emerald-100 mb-6">
            Access your professor dashboard to manage courses and quizzes.
          </p>
          <div className="flex items-center justify-center space-x-8">
            <div className="text-center">
              <div className="text-white text-lg font-semibold mb-1">50+</div>
              <div className="text-sm text-emerald-200">Professors</div>
            </div>
            <div className="text-center">
              <div className="text-white text-lg font-semibold mb-1">500+</div>
              <div className="text-sm text-emerald-200">Courses</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
