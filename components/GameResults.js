// components/GameResults.js
import React from "react";

const GameResults = ({ secretWord, gameResults, players, onPlayAgain }) => {
  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
        🎭 Game Results
      </h2>

      <div className="space-y-4 mb-8">
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <p className="text-gray-600 mb-2">The secret word was:</p>
          <p className="text-3xl font-bold text-gray-800">{secretWord}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <p className="text-gray-600 mb-2">
            The imposter{gameResults?.imposters?.length > 1 ? "s" : ""}{" "}
            {gameResults?.imposters?.length > 1 ? "were" : "was"}:
          </p>
          <div className="space-y-1">
            {gameResults?.imposters?.map((impIndex) => (
              <p key={impIndex} className="text-2xl font-bold text-purple-600">
                {players.find((p) => p.id === impIndex)?.name || "Unknown"}
              </p>
            )) || <p className="text-red-500">No imposters found</p>}
          </div>
        </div>

        <div className="bg-blue-100 rounded-2xl p-6 text-center">
          <h3 className="text-2xl font-bold text-blue-700">
            🎭 Game Complete!
          </h3>
          <p className="text-blue-600 mt-2">
            Now you know who the imposter was!
          </p>
        </div>
      </div>

      <button
        onClick={onPlayAgain}
        className="w-full bg-yellow-400 text-black font-bold py-4 px-8 rounded-2xl text-lg hover:bg-yellow-500 transition-colors"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameResults;
