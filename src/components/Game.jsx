import React, { useState, useEffect } from "react";
import { ArrowLeft, Heart, Star, Trophy } from "lucide-react";
import problems from "../data/problems.json";

export default function Game({ avatar, onBack }) {
  const [level, setLevel] = useState(1);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [showHint, setShowHint] = useState(false);

  const currentProblem = problems[level - 1];
  const isGameOver = lives === 0;
  const isVictory = level > problems.length;

  useEffect(() => {
    setFeedback("");
    setShowHint(false);
  }, [level]);

  function checkAnswer() {
    const userAnswer = parseFloat(input);
    const correctAnswer = currentProblem.answer;
    
    // Mejorada precisión para decimales
    if (Math.abs(userAnswer - correctAnswer) < 0.001) {
      setFeedback("✅ ¡Correcto! El monstruo se debilita...");
      setScore(score + 10);
      
      setTimeout(() => {
        if (level < problems.length) {
          setLevel(level + 1);
          setInput("");
        }
      }, 1500);
    } else {
      setFeedback(`❌ Incorrecto. La respuesta era: ${correctAnswer}`);
      setLives(lives - 1);
      setTimeout(() => {
        setInput("");
        setFeedback("");
      }, 2000);
    }
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      checkAnswer();
    }
  }

  if (isGameOver) {
    return (
      <div className="text-center p-8">
        <div className="text-6xl mb-4">💀</div>
        <h2 className="text-3xl font-bold text-red-400 mb-4">¡Game Over!</h2>
        <p className="text-gray-300 mb-6">El monstruo ha ganado esta vez...</p>
        <p className="text-xl mb-6">Puntuación final: {score}</p>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  if (isVictory) {
    return (
      <div className="text-center p-8">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-yellow-400 mb-4">¡Victoria!</h2>
        <p className="text-gray-300 mb-6">¡Has derrotado al monstruo de los números racionales!</p>
        <p className="text-xl mb-6">Puntuación final: {score}</p>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg transition-colors"
        >
          Jugar de nuevo
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
          Volver
        </button>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Star className="text-yellow-400" size={20} />
            <span className="font-bold">{score}</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className={i < lives ? "text-red-500" : "text-gray-600"}
                size={20}
                fill={i < lives ? "currentColor" : "none"}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Avatar y nivel */}
      <div className="text-center mb-6">
        <div className="text-6xl mb-2">{avatar.emoji}</div>
        <h2 className="text-2xl font-bold mb-2">Nivel {level} de {problems.length}</h2>
        <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${(level / problems.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Problema */}
      <div className="bg-gray-800 rounded-xl p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4 text-center">
          {currentProblem.question}
        </h3>
        
        <div className="flex gap-3 mb-4">
          <input
            type="number"
            step="0.01"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tu respuesta..."
          />
          <button
            onClick={checkAnswer}
            disabled={!input.trim()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors font-semibold"
          >
            Responder
          </button>
        </div>

        <button
          onClick={() => setShowHint(!showHint)}
          className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          {showHint ? "Ocultar pista" : "Mostrar pista"}
        </button>

        {showHint && (
          <div className="mt-3 p-3 bg-blue-900/30 rounded-lg text-sm text-blue-200">
            💡 {currentProblem.hint}
          </div>
        )}
      </div>

      {/* Feedback */}
      {feedback && (
        <div className={`text-center p-4 rounded-lg mb-4 ${
          feedback.includes('✅') 
            ? 'bg-green-900/30 text-green-300' 
            : 'bg-red-900/30 text-red-300'
        }`}>
          <p className="text-lg font-semibold">{feedback}</p>
        </div>
      )}

      {/* Monstruo */}
      <div className="text-center">
        <div className="text-8xl mb-2">
          {level <= 3 ? '👹' : level <= 6 ? '🐲' : '👿'}
        </div>
        <div className="text-gray-400 text-sm">
          Nivel de monstruo: {level <= 3 ? 'Principiante' : level <= 6 ? 'Intermedio' : 'Experto'}
        </div>
      </div>
    </div>
  );
}
