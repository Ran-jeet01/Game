// components/RevealCard.js
import React from "react";
import { X } from "lucide-react";

const RevealCard = ({
  currentPlayer,
  players,
  showWord,
  secretWord,
  secretHint,
  categories,
  selectedCategory,
  giveHints,
  slideRevealed,
  onSlideReveal,
  onNextPlayer,
}) => {
  const currentPlayerData = players[currentPlayer];

  return (
    <div className="p-4">
      <div className="flex justify-between items-start mb-8">
        <h1 className="text-4xl font-bold text-gray-800 leading-tight">
          IMPOSTER
          <br />
          WHO?
        </h1>
        <X size={24} className="text-gray-400" />
      </div>

      <div className="relative">
        <div
          className={`bg-yellow-400 rounded-3xl p-8 text-center transition-all duration-500 ${
            slideRevealed ? "transform translate-y-0" : ""
          }`}
          style={{ minHeight: "400px" }}
        >
          <h2 className="text-4xl font-bold text-black mb-8">
            {currentPlayerData.name.toUpperCase()}
          </h2>

          {!showWord ? (
            <div className="space-y-8">
              <p className="text-black text-lg">
                Do not tell the word to other players.
              </p>

              <div className="flex flex-col items-center space-y-4">
                <div className="text-6xl text-black animate-bounce">↑</div>
                <p className="text-black text-xl font-semibold">
                  Slide up to reveal
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {currentPlayerData.isImposter ? (
                <div>
                  <h3 className="text-3xl font-bold text-red-600 mb-4">
                    🕵️ YOU ARE THE IMPOSTER!
                  </h3>
                  <p className="text-black text-lg mb-4">
                    Listen carefully to figure out the secret word!
                  </p>
                  {giveHints && (
                    <p className="text-black text-base">
                      Hint: {secretHint}
                      {/* Hint: {categories[selectedCategory].name} */}
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <p className="text-black text-xl mb-4">Your word is:</p>
                  <h3 className="text-5xl font-bold text-black mb-6">
                    {secretWord}
                  </h3>
                  <p className="text-black text-lg">
                    Give clues without saying the word!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Slide gesture area */}
        {!showWord && (
          <div
            className="absolute inset-0 z-10 cursor-pointer"
            onClick={onSlideReveal}
            onTouchStart={onSlideReveal}
          />
        )}
      </div>

      {showWord && (
        <button
          onClick={onNextPlayer}
          className="w-full mt-6 bg-gray-800 text-white font-bold py-4 px-8 rounded-2xl text-lg flex items-center justify-center space-x-2"
        >
          <span>⏭</span>
          <span>NEXT PLAYER</span>
        </button>
      )}
    </div>
  );
};

export default RevealCard;
