import React from "react";

const avatars = [
  { id: "wizard", name: "Mago", emoji: "🧙‍♂️", color: "from-purple-500 to-blue-500" },
  { id: "warrior", name: "Guerrero", emoji: "⚔️", color: "from-red-500 to-orange-500" },
  { id: "scholar", name: "Erudito", emoji: "📚", color: "from-green-500 to-teal-500" },
  { id: "explorer", name: "Explorador", emoji: "🗺️", color: "from-blue-500 to-cyan-500" },
  { id: "inventor", name: "Inventor", emoji: "⚡", color: "from-yellow-500 to-orange-500" }
];

export default function AvatarSelect({ onSelect }) {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
        Racionales Game
      </h1>
      <p className="text-gray-300 mb-8 text-lg">
        Elige tu avatar para comenzar la aventura matemática
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-4xl mx-auto">
        {avatars.map((avatar) => (
          <button
            key={avatar.id}
            className={`p-6 rounded-xl bg-gradient-to-br ${avatar.color} hover:scale-105 transform transition-all duration-200 shadow-lg hover:shadow-xl`}
            onClick={() => onSelect(avatar)}
          >
            <div className="text-4xl mb-2">{avatar.emoji}</div>
            <div className="text-white font-semibold">{avatar.name}</div>
          </button>
        ))}
      </div>
      
      <div className="mt-8 text-sm text-gray-400">
        <p>🎯 Resuelve ecuaciones • 📈 Sube de nivel • 🏆 Derrota al monstruo</p>
      </div>
    </div>
  );
}
