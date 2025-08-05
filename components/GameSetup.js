// components/GameSetup.js
import React from "react";
import { useState } from "react";
import { ChevronRight, ChevronLeft, Crown, Edit3 } from "lucide-react";

const GameSetup = ({
  players,
  selectedCategory,
  setSelectedCategory,
  categories,
  numImposters,
  setnumImposters,
  timeLimit,
  setTimeLimit,
  giveHints,
  setGiveHints,
  onEditPlayers,
  onStartGame,
}) => {
  const [edit, setEdit] = useState(false);
  console.log("GameSetup rendered with players:", players.length);
  return (
    <div className="p-4 space-y-4">
      {/* Game Mode */}
      {/* <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="text-gray-600 text-sm mb-2">
          <strong>Classic:</strong> Gather in the same room and pass the device
          between players.
        </div>
        <div className="text-gray-400 text-sm">
          <strong>Online:</strong> Play in your group chat (WhatsApp, iMessage,
          etc.)
        </div>
      </div> */}

      {/* Players Section */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">✋</span>
            <span className="font-semibold text-gray-800">PLAYERS</span>
          </div>
          <button onClick={onEditPlayers} className="text-gray-500">
            <Edit3 size={20} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {players.slice(0, 3).map((player) => (
            <div
              key={player.id}
              className="bg-gray-100 px-4 py-2 text-black rounded-full text-sm font-medium"
            >
              {player.name}
            </div>
          ))}
          {players.length > 3 && (
            <div className="bg-gray-100 px-4 py-2 rounded-full text-sm font-medium">
              +{players.length - 3} more
            </div>
          )}
        </div>
      </div>

      {/* Categories Section */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🐔</span>
            <span className="font-semibold text-gray-800">CATEGORIES</span>
          </div>
          <ChevronRight size={20} className="text-gray-400" />
        </div>

        <div className="space-y-2">
          {Object.entries(categories)
            .slice(0, 3)
            .map(([key, category]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  selectedCategory === key
                    ? "bg-gray-400 text-gray-800"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category.name}
              </button>
            ))}
        </div>
      </div>

      {/* Imposters Section */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🕵️</span>
            <span className="font-semibold text-gray-800">IMPOSTERS</span>
          </div>
          <Edit3
            onClick={() => setEdit((prev) => !prev)}
            size={20}
            className="text-gray-400"
          />
        </div>
        {edit ? (
          <>
            {/* <input
              type="number"
              min={1}
              max={players.length - 1}
              value={numImposters}
              onChange={(e) => {
                setnumImposters(e.target.value);
              }}
            /> */}
            <div className="text-gray-600 text-[20px] flex">
              {numImposters} Imposter{numImposters > 1 ? "s" : ""}{" "}
              <ChevronLeft
                size={40}
                className="text-gray-400"
                onClick={() => {
                  if (numImposters >= 2) {
                    setnumImposters((prev) => prev - 1);
                  }
                }}
              />{" "}
              {"  "}
              <ChevronRight
                size={40}
                className="text-gray-400"
                onClick={() => {
                  if (numImposters < players.length - 1) {
                    setnumImposters((prev) => prev + 1);
                  }
                }}
              />
            </div>
            <button
              onClick={() => setEdit((prev) => !prev)}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition duration-200"
            >
              Done
            </button>
          </>
        ) : (
          <div className="text-gray-600">{numImposters} Imposter</div>
        )}
      </div>

      {/* Settings Section */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          {/* <div className="flex items-center space-x-2">
            <span className="text-2xl">⏰</span>
            <span className="font-semibold text-gray-800">TIME LIMIT</span>
          </div> */}
          {/* <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={timeLimit}
              onChange={(e) => setTimeLimit(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-800">
              eeeee
            </div>
          </label> */}
        </div>

        <div className="text-gray-600 text-sm mb-4">
          {timeLimit ? "Enabled" : "Disabled"}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">👑</span>
            <div>
              <div className="font-semibold text-gray-800">IMPOSTERS</div>
              <div className="text-gray-600 text-sm">
                Give imposters a hint about the word to help them blend in
                better.
              </div>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={giveHints}
              onChange={(e) => setGiveHints(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gray-800"></div>
          </label>
        </div>
      </div>

      {/* Start Game Button */}
      <div className="relative">
        <button
          onClick={onStartGame}
          className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold py-4 px-8 rounded-2xl text-lg shadow-lg hover:scale-105 transition-transform flex items-center justify-center space-x-2"
        >
          <span>▶</span>
          <span>START GAME</span>
        </button>

        {/* Floating Crown Icon */}
        {/* <div className="absolute -top-8 -left-4 bg-red-500 rounded-full p-3 shadow-lg">
          <Crown className="text-white" size={24} />
        </div> */}
      </div>
    </div>
  );
};

export default GameSetup;
