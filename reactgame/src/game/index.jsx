import { useRef, useState } from "react";

export const NumberGuesing = () => {
  const inputRef = useRef(null);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [showRestart, setShowRestart] = useState(false);
  const com = useRef(Math.floor(Math.random() * 100) + 1);

  const handleNumber = () => {
    const choose = Number(guess);

    if (choose < 1 || choose > 100) {
      setMessage("Please enter a valid number (1-100)");
    } else if (choose === com.current) {
      setMessage("Congratulations ✌");
      setShowRestart(true);
      setGuess("");
    } else {
      setMessage(choose < com.current ? "Too Low" : "Too High");
    }

    inputRef.current.focus();
  };

  const handleRestart = () => {
    com.current = Math.floor(Math.random() * 100) + 1;
    setGuess("");
    setMessage("");
    setShowRestart(false);
  };

  return (
    // <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 via-pink-400 to-orange-400">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-96 flex flex-col items-center">
        <h1 className="text-2xl font-bold mb-4 text-purple-700">Number Guessing Game</h1>

        <label className="text-lg font-medium mb-2">Guess a Number (1-100)</label>
        <input
          className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4"
          type="number"
          min="1"
          max="100"
          ref={inputRef}
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
        />

        <p
          className="text-center font-bold text-lg mb-4"
          style={{
            color:
              message === "Congratulations ✌"
                ? "green"
                : message === "Too Low" || message === "Too High"
                ? "orange"
                : "red",
          }}
        >
          {message}
        </p>

        <button
          className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition duration-300 mb-2 w-full"
          onClick={handleNumber}
        >
          Check
        </button>

        <button
          className={`bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition duration-300 w-full ${
            showRestart ? "block animate-bounce" : "hidden"
          }`}
          onClick={handleRestart}
        >
          Restart
        </button>
      </div>
  /* The `</div>` closing tag in the code snippet is used to close the opening `<div>` tag that starts
  the container element for the Number Guessing Game component. In JSX (JavaScript XML), which is
  used in React, components are typically written in a tree-like structure where elements are nested
  within each other. The closing tag `</div>` is necessary to properly close the opening `<div>` tag
  and maintain the structure of the component. This ensures that the JSX code is valid and can be
  rendered correctly by React. */
    // </div>
  );
};

// Summary of fixes

// const com = useRef(...)

// setMessage(...) for updating message

// <button disabled={isdisable}> (not disable)

// Restart → setdisable(false) + new random number

// Comparison: choose < com.current ? "Too Low" : "Too High"
