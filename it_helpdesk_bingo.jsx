import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

export default function HelpdeskBingo() {
  const initialSquares = [
    "Password reset",
    "VPN not working",
    "No audio",
    "Monitors not displaying",
    "Can't print",
    "Ticket has no details",
    '"It was working yesterday"',
    "Needs admin rights",
    "FREE SPACE",
    "Cleared browser cache, issue fixed",
    "Cable wasn’t plugged in all the way",
    "App won’t open",
    "New hire setup",
    "No network access",
    "Keyboard/mouse not working",
    "User forgot password again",
    "Printer offline",
    "Slow computer",
    "Locked out of account",
    '"My email stopped working"',
    '"It’s urgent!"',
    "Forgot to attach screenshot",
    "Can’t connect to Wi-Fi",
    "Outlook won’t load",
    "Needs software installed",
  ];

  const [checked, setChecked] = useState(Array(initialSquares.length).fill(false));
  const [bingo, setBingo] = useState(false);

  const toggleSquare = (index) => {
    const newChecked = [...checked];
    newChecked[index] = !newChecked[index];
    setChecked(newChecked);
  };

  const resetBoard = () => {
    setChecked(Array(initialSquares.length).fill(false));
    setBingo(false);
  };

  const checkBingo = (board) => {
    const lines = [];
    // Rows
    for (let i = 0; i < 5; i++) lines.push(board.slice(i * 5, i * 5 + 5));
    // Columns
    for (let i = 0; i < 5; i++) lines.push([board[i], board[i + 5], board[i + 10], board[i + 15], board[i + 20]]);
    // Diagonals
    lines.push([board[0], board[6], board[12], board[18], board[24]]);
    lines.push([board[4], board[8], board[12], board[16], board[20]]);

    return lines.some((line) => line.every((square) => square));
  };

  useEffect(() => {
    if (checkBingo(checked)) {
      setBingo(true);
    }
  }, [checked]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-gray-900 flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
      {bingo && <Confetti recycle={false} numberOfPieces={400} gravity={0.2} />}

      <h1 className="text-4xl font-bold mb-6 text-center">💻 IT Helpdesk Bingo</h1>
      <div className="grid grid-cols-5 gap-3 max-w-3xl">
        {initialSquares.map((square, i) => (
          <motion.div
            key={i}
            whileTap={{ scale: 0.9 }}
            onClick={() => toggleSquare(i)}
            className={`p-4 text-center rounded-2xl cursor-pointer border transition-all duration-200 select-none shadow-md font-medium text-sm sm:text-base ${
              checked[i]
                ? "bg-green-500 border-green-300 text-black"
                : "bg-gray-800 border-gray-600 hover:bg-gray-700"
            }`}
          >
            {square}
          </motion.div>
        ))}
      </div>

      {bingo && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-green-400 mt-6 animate-bounce"
        >
          🎉 BINGO! 🎉
        </motion.div>
      )}

      <Button onClick={resetBoard} className="mt-6 bg-blue-600 hover:bg-blue-500 rounded-xl px-4 py-2">
        Reset Board
      </Button>
      <p className="text-gray-400 text-sm mt-4">Click each square when it happens during your shift!</p>
    </div>
  );
}
