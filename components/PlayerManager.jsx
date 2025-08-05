import React, { useEffect, useState } from "react";
import {
  loadPlayersFromStorage,
  savePlayersToStorage,
  clearPlayersFromStorage,
} from "../utils/playerStorage";

const defaultPlayers = [
  { id: 0, name: "Player 1", isImposter: false },
  { id: 1, name: "Player 2", isImposter: false },
  { id: 2, name: "Player 3", isImposter: false },
];

const PlayerManager = ({ onPlayersChange }) => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const stored = loadPlayersFromStorage();
    if (stored && stored.length >= 3) {
      setPlayers(stored);
    } else {
      setPlayers(defaultPlayers);
    }
  }, []);

  useEffect(() => {
    if (players.length >= 3) {
      savePlayersToStorage(players);
      onPlayersChange(players);
    }
  }, [players]);

  const addPlayer = () => {
    const newPlayer = {
      id: Date.now(),
      name: `Player ${players.length + 1}`,
      isImposter: false,
    };
    setPlayers([...players, newPlayer]);
  };

  const removePlayer = (id) => {
    if (players.length > 3) {
      setPlayers(players.filter((p) => p.id !== id));
    }
  };

  const resetPlayers = () => {
    clearPlayersFromStorage();
    setPlayers(defaultPlayers);
  };

  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-lg font-bold mb-2">Player List</h2>
      <ul className="mb-3">
        {players.map((player) => (
          <li
            key={player.id}
            className="flex justify-between items-center mb-1"
          >
            <span>{player.name}</span>
            <button
              onClick={() => removePlayer(player.id)}
              disabled={players.length <= 3}
              className="text-sm text-red-500"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <button
          onClick={addPlayer}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Add Player
        </button>
        <button
          onClick={resetPlayers}
          className="bg-gray-500 text-white px-3 py-1 rounded"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default PlayerManager;
