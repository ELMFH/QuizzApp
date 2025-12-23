import { useState, useEffect } from "react";
import { Clock, AlertCircle, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";

export default function TakeQuiz({ quiz, onSubmit, onCancel }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(quiz.questions.length).fill(-1));
  const [timeRemaining, setTimeRemaining] = useState(quiz.duration * 60); 
  const [showSubmitWarning, setShowSubmitWarning] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const answeredCount = answers.filter(a => a !== -1).length;
  const unansweredCount = quiz.questions.length - answeredCount;

  // Timer countdown
  useEffect(() => {
    if (timeRemaining <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeRemaining(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeRemaining]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswerSelect = (index) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) setCurrentQuestionIndex(currentQuestionIndex - 1);
  };

  const handleSubmit = () => {
    if (unansweredCount > 0 && timeRemaining > 0) {
      setShowSubmitWarning(true);
      return;
    }
    onSubmit(answers);
  };

  const confirmSubmit = () => onSubmit(answers);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header with Timer */}
      <div className="border-emerald-200 bg-gradient-to-r from-emerald-50 to-white rounded-xl shadow">
        <div className="py-4 px-6 flex items-center justify-between">
          <div>
            <h2 className="text-gray-800 mb-1">{quiz.title}</h2>
            <p className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} sur {quiz.questions.length}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Temps restant</p>
              <div className={`flex items-center space-x-2 ${timeRemaining < 300 ? 'text-red-600' : 'text-emerald-600'}`}>
                <Clock className="w-5 h-5" />
                <span className="text-xl">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span className="text-gray-600">{answeredCount} répondue{answeredCount > 1 ? 's' : ''}</span>
        </div>
        <div className="flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-orange-500" />
          <span className="text-gray-600">{unansweredCount} non répondue{unansweredCount > 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between">
          <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs">
            Question {currentQuestionIndex + 1}
          </span>
          {answers[currentQuestionIndex] !== -1 && (
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Répondue</span>
          )}
        </div>
        <div className="p-6 space-y-6">
          <p className="text-gray-800">{currentQuestion.text}</p>

          <div className="space-y-3">
            {currentQuestion.choices.map((choice, index) => (
              <div
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:bg-gray-50 ${
                  answers[currentQuestionIndex] === index ? "border-emerald-500 bg-emerald-50" : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestionIndex}`}
                  checked={answers[currentQuestionIndex] === index}
                  onChange={() => handleAnswerSelect(index)}
                  className="mt-0.5"
                />
                <label className="flex-1 cursor-pointer text-gray-700">
                  {String.fromCharCode(65 + index)}. {choice}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="flex items-center px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Précédent
        </button>

        <div className="flex items-center space-x-2">
          {quiz.questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`w-8 h-8 rounded-full text-sm transition-all ${
                index === currentQuestionIndex
                  ? "bg-emerald-600 text-white"
                  : answers[index] !== -1
                  ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {!isLastQuestion ? (
          <button onClick={handleNext} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center">
            Suivant <ArrowRight className="w-4 h-4 ml-2" />
          </button>
        ) : (
          <button onClick={handleSubmit} className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg">
            Soumettre le Quiz
          </button>
        )}
      </div>

      {/* Warning Dialog */}
      {showSubmitWarning && (
        <div className="border-orange-200 bg-orange-50 rounded-xl shadow p-6">
          <div className="flex items-start space-x-4">
            <AlertCircle className="w-6 h-6 text-orange-600 mt-1" />
            <div className="flex-1">
              <h3 className="text-orange-900 mb-2">Attention!</h3>
              <p className="text-orange-800 mb-4">
                Vous avez {unansweredCount} question{unansweredCount > 1 ? 's' : ''} non répondue{unansweredCount > 1 ? 's' : ''}. Êtes-vous sûr de vouloir soumettre le quiz maintenant?
              </p>
              <div className="flex items-center space-x-3">
                <button onClick={confirmSubmit} className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg">Oui, Soumettre</button>
                <button onClick={() => setShowSubmitWarning(false)} className="border px-4 py-2 rounded-lg">Continuer le Quiz</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Button */}
      <div className="text-center">
        <button
          onClick={onCancel}
          className="flex items-center text-gray-600 hover:text-gray-900 px-4 py-2"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Annuler et Retourner
        </button>
      </div>
    </div>
  );
}
