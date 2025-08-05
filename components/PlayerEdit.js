// components/PlayerEdit.js
import React from 'react';
import { Edit3, X, Plus } from 'lucide-react';

const PlayerEdit = ({ 
  players, 
  newPlayerName, 
  setNewPlayerName, 
  editingPlayer, 
  setEditingPlayer, 
  onAddPlayer, 
  onRemovePlayer, 
  onEditPlayer, 
  onHandlePlayerNameChange, 
  onBack 
}) => {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="text-gray-600">
          ← Back
        </button>
        <h1 className="text-xl font-bold text-gray-800">EDIT PLAYERS</h1>
        <div></div>
      </div>

      <div className="text-center text-gray-600 mb-6">
        <div className="font-semibold">3-20 players</div>
        <div className="text-sm">Tap a name to edit</div>
      </div>

      <div className="space-y-3 mb-6">
        {players.map((player) => (
          <div key={player.id} className="flex items-center space-x-3">
            <div className="flex-1 bg-white rounded-2xl p-4 flex items-center space-x-3">
              <Edit3 size={16} className="text-gray-400" />
              {editingPlayer === player.id ? (
                <input
                  type="text"
                  value={player.name}
                  onChange={(e) => onHandlePlayerNameChange(player.id, e.target.value)}
                  onBlur={() => onEditPlayer(player.id, player.name)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      onEditPlayer(player.id, player.name);
                    }
                  }}
                  className="flex-1 bg-transparent outline-none font-medium text-gray-800"
                  autoFocus
                  maxLength={20}
                />
              ) : (
                <span 
                  onClick={() => setEditingPlayer(player.id)}
                  className="flex-1 cursor-pointer font-medium text-gray-800 hover:text-gray-600 transition-colors"
                >
                  {player.name}
                </span>
              )}
            </div>
            <button 
              onClick={() => onRemovePlayer(player.id)}
              className="text-red-500 p-2"
            >
              <X size={20} />
            </button>
          </div>
        ))}
      </div>

      {/* Add Player */}
      <div className="flex items-center space-x-3">
        <div className="flex-1 bg-white rounded-2xl p-4 border-2 border-yellow-300">
          <input
            type="text"
            placeholder="Add player name"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && onAddPlayer()}
            className="w-full bg-transparent outline-none text-gray-600"
          />
        </div>
        <button 
          onClick={onAddPlayer}
          className="bg-yellow-400 rounded-2xl p-4 text-black font-bold"
        >
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
};

export default PlayerEdit;
