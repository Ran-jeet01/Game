const STORAGE_KEY = "players";

export const loadPlayersFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (err) {
    console.error("Error loading players from localStorage:", err);
    return null;
  }
};

export const savePlayersToStorage = (players) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
  } catch (err) {
    console.error("Error saving players to localStorage:", err);
  }
};

export const clearPlayersFromStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("Error clearing players from localStorage:", err);
  }
};
