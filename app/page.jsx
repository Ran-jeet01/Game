"use client";
// Main Game Component (pages/index.js or app/page.js)
import React, { useState } from "react";
import StatusBar from "../components/StatusBar";
import GameSetup from "../components/GameSetup";
import PlayerEdit from "../components/PlayerEdit";
import RevealCard from "../components/RevealCard";
import Discussion from "../components/Discussion";
import GameResults from "../components/GameResults";

const ImpostorGame = () => {
  const [gameState, setGameState] = useState("setup");
  const [players, setPlayers] = useState([
    { id: 0, name: "Player 1", isImposter: false },
    { id: 1, name: "Player 2", isImposter: false },
    { id: 2, name: "Player 3", isImposter: false },
  ]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [secretWord, setSecretWord] = useState("");
  const [gameResults, setGameResults] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("everyday");
  const [numImposters, setNumImposters] = useState(1);
  const [timeLimit, setTimeLimit] = useState(false);
  const [giveHints, setGiveHints] = useState(false);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [showWord, setShowWord] = useState(false);
  const [slideRevealed, setSlideRevealed] = useState(false);

  const categories = {
    everyday: {
      name: "🏠 Everyday Objects (Nepal)",
      words: [
        { item: "Bucket", hint: "bathroom" },
        { item: "PressureCooker", hint: "kitchen" },
        { item: "Chappal", hint: "feet" },
        { item: "Torch", hint: "dark" },
        { item: "RaksiBottle", hint: "hidden" },
        { item: "Thermos", hint: "hot" },
        { item: "Mug", hint: "brushing" },
        { item: "Mat", hint: "floor" },
        { item: "TVRemote", hint: "control" },
        { item: "Helmet", hint: "safety" },
        { item: "Inverter", hint: "backup" },
        { item: "Umbrella", hint: "rain" },
        { item: "Khurpa", hint: "garden" },
        { item: "Balti", hint: "water" },
        { item: "Bag", hint: "carry" },
        { item: "Goggles", hint: "sun" },
        { item: "Diary", hint: "write" },
        { item: "Slippers", hint: "doorway" },
        { item: "Mirror", hint: "face" },
        { item: "Scissors", hint: "cut" },
      ],
    },

    food: {
      name: "🍕 Foods & Drinks (Nepal)",
      words: [
        { item: "Momo", hint: "hot" },
        { item: "SelRoti", hint: "festival" },
        { item: "Chatamari", hint: "newari" },
        { item: "Yomari", hint: "sweet" },
        { item: "Gundruk", hint: "sour" },
        { item: "Thukpa", hint: "soup" },
        { item: "Chiya", hint: "morning" },
        { item: "Sukuti", hint: "dry" },
        { item: "AaluDum", hint: "spicy" },
        { item: "JujuDhau", hint: "thick" },
        { item: "PaniPuri", hint: "crowd" },
        { item: "Sekuwa", hint: "barbecue" },
        { item: "Dhido", hint: "traditional" },
        { item: "Tama", hint: "sour" },
        { item: "Pickle", hint: "tangy" },
        { item: "Choyla", hint: "burnt" },
        { item: "Lassi", hint: "summer" },
        { item: "Achar", hint: "side" },
        { item: "SamayBaji", hint: "plate" },
        { item: "Churpi", hint: "chew" },
      ],
    },

    famous: {
      name: "👤 Famous People",
      words: [
        { item: "Prachanda", hint: "maoist" },
        { item: "Paras", hint: "controversy" },
        { item: "Sandeep", hint: "cricket" },
        { item: "Gagan", hint: "youth" },
        { item: "KP", hint: "oligarch" },
        { item: "Anuradha", hint: "voice" },
        { item: "Ravi", hint: "youth" },
        { item: "RatoMachhindranath", hint: "god" },
        { item: "Tenzing", hint: "everest" },
        { item: "LaxmiPrasad", hint: "poet" },
        { item: "BhupiSherchan", hint: "modern" },
        { item: "Balen", hint: "mayor" },
        { item: "ManojGajurel", hint: "mimic" },
        { item: "MadanKrishna", hint: "duo" },
        { item: "RajeshHamal", hint: "hero" },
      ],
    },
  };

  // Player management functions
  const addPlayer = () => {
    if (newPlayerName.trim() && players.length < 20) {
      setPlayers([
        ...players,
        {
          id: players.length,
          name: newPlayerName.trim(),
          isImposter: false,
        },
      ]);
      setNewPlayerName("");
    }
  };

  const removePlayer = (id) => {
    if (players.length > 3) {
      setPlayers(players.filter((p) => p.id !== id));
    }
  };

  const editPlayer = (id, newName) => {
    if (newName.trim()) {
      setPlayers(
        players.map((p) => (p.id === id ? { ...p, name: newName.trim() } : p))
      );
    }
    setEditingPlayer(null);
  };

  const handlePlayerNameChange = (id, newName) => {
    setPlayers(players.map((p) => (p.id === id ? { ...p, name: newName } : p)));
  };

  // Game flow functions
  const initializeGame = () => {
    const shuffledPlayers = [...players].map((p, i) => ({
      ...p,
      id: i,
      isImposter: false,
    }));

    const imposterIndices = [];
    while (imposterIndices.length < numImposters) {
      const randomIndex = Math.floor(Math.random() * shuffledPlayers.length);
      if (!imposterIndices.includes(randomIndex)) {
        imposterIndices.push(randomIndex);
        shuffledPlayers[randomIndex].isImposter = true;
      }
    }

    const words = categories[selectedCategory].words;
    const randomWord = words[Math.floor(Math.random() * words.length)];

    setPlayers(shuffledPlayers);
    setSecretWord(randomWord);
    setCurrentPlayer(0);
    setGameResults(null);
    setShowWord(false);
    setSlideRevealed(false);
    setGameState("reveal");
  };

  const handleSlideReveal = () => {
    setSlideRevealed(true);
    setTimeout(() => setShowWord(true), 300);
  };

  const nextPlayer = () => {
    if (currentPlayer < players.length - 1) {
      setCurrentPlayer(currentPlayer + 1);
      setShowWord(false);
      setSlideRevealed(false);
    } else {
      setGameState("discussion");
    }
  };

  const revealImposter = () => {
    calculateResults();
  };

  const calculateResults = () => {
    const imposters = players.filter((p) => p.isImposter);

    setGameResults({
      imposters: imposters.map((imp) => imp.id),
      imposterNames: imposters.map((imp) => imp.name),
    });

    setGameState("results");
  };

  const resetGame = () => {
    setGameState("setup");
    setShowWord(false);
    setSlideRevealed(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* <StatusBar /> */}

      {gameState === "setup" && (
        <GameSetup
          players={players}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
          numImposters={numImposters}
          timeLimit={timeLimit}
          setTimeLimit={setTimeLimit}
          giveHints={giveHints}
          setGiveHints={setGiveHints}
          onEditPlayers={() => setGameState("playerEdit")}
          onStartGame={initializeGame}
          setnumImposters={setNumImposters}
        />
      )}

      {gameState === "playerEdit" && (
        <PlayerEdit
          players={players}
          newPlayerName={newPlayerName}
          setNewPlayerName={setNewPlayerName}
          editingPlayer={editingPlayer}
          setEditingPlayer={setEditingPlayer}
          onAddPlayer={addPlayer}
          onRemovePlayer={removePlayer}
          onEditPlayer={editPlayer}
          onHandlePlayerNameChange={handlePlayerNameChange}
          onBack={() => setGameState("setup")}
        />
      )}

      {gameState === "reveal" && (
        <RevealCard
          currentPlayer={currentPlayer}
          players={players}
          showWord={showWord}
          secretWord={secretWord.item}
          secretHint={secretWord.hint}
          categories={categories}
          selectedCategory={selectedCategory}
          giveHints={giveHints}
          slideRevealed={slideRevealed}
          onSlideReveal={handleSlideReveal}
          onNextPlayer={nextPlayer}
        />
      )}

      {gameState === "discussion" && (
        <Discussion
          categories={categories}
          selectedCategory={selectedCategory}
          onRevealImposter={revealImposter}
        />
      )}

      {gameState === "results" && gameResults && (
        <GameResults
          secretWord={secretWord.item}
          secretHint={secretWord.hint}
          gameResults={gameResults}
          players={players}
          onPlayAgain={resetGame}
        />
      )}
    </div>
  );
};

export default ImpostorGame;
