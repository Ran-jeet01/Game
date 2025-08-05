
// components/Discussion.js
import React from 'react';

const Discussion = ({ categories, selectedCategory, onRevealImposter }) => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 w-full max-w-md text-center shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">🗣️ Discussion Time!</h2>
        <div className="space-y-4 mb-8">
          <p className="text-gray-700 text-lg">Everyone discuss the word!</p>
          <p className="text-gray-600">Each player gives ONE clue without saying the word</p>
          <p className="text-red-600 font-semibold">Imposter: Listen and try to blend in!</p>
        </div>

        <div className="bg-gray-100 rounded-2xl p-4 mb-6">
          <p className="text-gray-600">Category: <span className="font-bold text-gray-800">{categories[selectedCategory].name}</span></p>
        </div>

        <button
          onClick={onRevealImposter}
          className="w-full bg-red-500 text-white font-bold py-4 px-8 rounded-2xl text-lg hover:bg-red-600 transition-colors"
        >
          Reveal Imposter
        </button>
      </div>
    </div>
  );
};

export default Discussion;