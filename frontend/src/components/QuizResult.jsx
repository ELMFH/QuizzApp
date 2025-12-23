import { CheckCircle2, XCircle, Trophy, ArrowLeft, TrendingUp } from "lucide-react";

export default function QuizResult({ quiz, attempt, onBackToQuizzes }) {
  const correctCount = quiz.questions.filter(
    (question, index) => attempt.answers[index] === question.correctAnswer
  ).length;

  const incorrectCount = attempt.totalQuestions - correctCount;
  const percentage = attempt.score;
  const isPassed = percentage >= 60;

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-emerald-600";
    if (score >= 40) return "text-orange-600";
    return "text-red-600";
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return "bg-green-50 border-green-200";
    if (score >= 60) return "bg-emerald-50 border-emerald-200";
    if (score >= 40) return "bg-orange-50 border-orange-200";
    return "bg-red-50 border-red-200";
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Score Card */}
      <div className={`border-2 rounded-xl ${getScoreBgColor(percentage)}`}>
        <div className="py-8 text-center">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${getScoreBgColor(percentage)}`}>
            {isPassed ? (
              <Trophy className={`w-10 h-10 ${getScoreColor(percentage)}`} />
            ) : (
              <TrendingUp className="w-10 h-10 text-orange-600" />
            )}
          </div>
          <h2 className="text-gray-800 mb-2">{isPassed ? "Félicitations!" : "Quiz Complété"}</h2>
          <p className="text-gray-600 mb-6">
            {isPassed ? "Vous avez réussi le quiz!" : "Continuez à travailler pour améliorer votre score."}
          </p>
          <div className={`text-6xl ${getScoreColor(percentage)} mb-2`}>{Math.round(percentage)}%</div>
          <p className="text-gray-600">{correctCount} bonnes réponses sur {attempt.totalQuestions} questions</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl text-gray-900 mb-1">{correctCount}</p>
          <p className="text-sm text-gray-600">Correctes</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="text-2xl text-gray-900 mb-1">{incorrectCount}</p>
          <p className="text-sm text-gray-600">Incorrectes</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <Trophy className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
          <p className="text-2xl text-gray-900 mb-1">{Math.round(percentage)}%</p>
          <p className="text-sm text-gray-600">Score</p>
        </div>
      </div>

      {/* Quiz Details */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold mb-4">Détails du Quiz</h3>
          <div className="space-y-2">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Titre</span>
              <span className="text-gray-900">{quiz.title}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Module</span>
              <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">{quiz.module?.toUpperCase()}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Groupe</span>
              <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{quiz.group_name?.toUpperCase()}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Statut</span>
              <span className={`px-2 py-1 rounded-full ${isPassed ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                {isPassed ? "Réussi" : "À Améliorer"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Correct Answers */}
      <div className="space-y-4">
        {quiz.questions.map((question, index) => {
          const studentAnswer = attempt.answers[index];
          const isCorrect = studentAnswer === question.correctAnswer;

          return (
            <div key={question.id} className={`p-4 rounded-lg border-2 ${isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
              <div className="flex items-start space-x-3 mb-3">
                {isCorrect ? <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" /> : <XCircle className="w-5 h-5 text-red-600 mt-1" />}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">Question {index + 1}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {isCorrect ? "Correct" : "Incorrect"}
                    </span>
                  </div>
                  <p className="text-gray-800 mb-3">{question.text}</p>
                  <div className="space-y-2">
                    {question.choices.map((choice, choiceIndex) => {
                      const isStudentAnswer = studentAnswer === choiceIndex;
                      const isCorrectAnswer = question.correctAnswer === choiceIndex;
                      return (
                        <div key={choiceIndex} className={`p-3 rounded-lg border flex items-center space-x-2 ${isCorrectAnswer ? "bg-green-100 border-green-300" : isStudentAnswer ? "bg-red-100 border-red-300" : "bg-white border-gray-200"}`}>
                          {isCorrectAnswer && <CheckCircle2 className="w-4 h-4 text-green-600" />}
                          {isStudentAnswer && !isCorrectAnswer && <XCircle className="w-4 h-4 text-red-600" />}
                          <span className={`${isCorrectAnswer ? "text-green-900" : isStudentAnswer ? "text-red-900" : "text-gray-700"}`}>
                            {String.fromCharCode(65 + choiceIndex)}. {choice}
                          </span>
                          {isCorrectAnswer && <span className="ml-auto bg-green-200 text-green-800 px-2 py-0.5 rounded-full text-xs">Bonne réponse</span>}
                          {isStudentAnswer && !isCorrectAnswer && <span className="ml-auto bg-red-200 text-red-800 px-2 py-0.5 rounded-full text-xs">Votre réponse</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Back Button */}
      <div className="flex justify-center">
        <button onClick={onBackToQuizzes} className="bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-lg flex items-center">
          <ArrowLeft className="w-4 h-4 mr-2" /> Retour aux Quiz
        </button>
      </div>
    </div>
  );
}
