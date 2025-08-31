import { useState, useEffect } from "react";
import Confetti from "react-confetti";

const themes =[
  {
    name:"Classic ❌",
    X:{color:"red",  fontFamily: "Baloo 2, cursive",icon:"X" },
     O:{color:"blue",  fontFamily: "Baloo 2, cursive",icon:"O" },
  },
   {
    name:"Emoji 😁",
    X:{icon:"❌" },
     O:{icon:"⭕" },
  },
     {
    name:"Fire & ice 🥶",
    X:{icon:"🔥" },
     O:{icon:"🧊" },
  },
    {
    name:"Space 👽",
    X:{icon:"🌟" },
     O:{icon:"🌑" },
  },
    {
    name:"Smileys 😍",
    X:{icon:"🤩" },
     O:{icon:"😎" },
  },
    {
    name:"Food 😋",
    X:{icon:"🍟" },
     O:{icon:"🍔" },
  },
];



function Square({ value, onSquareClick, theme }) {
const style = value === "X" ? theme.X : value === "O" ? theme.O : {};

  
  
     return (
    <button
      onClick={onSquareClick}
      className="w-24 h-24 flex items-center justify-center bg-white hover:scale-110 transition-transform"
    >
      <span
        style={{
          color: style.color,
          fontFamily: style.fontFamily,
          fontSize: "3rem",
        }}
      >
        {style.icon || ""}
      </span>
    </button>
     );
}

export default function Board() {
  const [xIsnext, setXIsnext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [showConfetti, setShowConfetti] = useState(false);
  const [xscore, setXscore] = useState(0);
  const [oscore, setOscore] = useState(0);
  const [currenttheme, setCurrenttheme] = useState(themes[0]);
const [menuopen, setMenuopen] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // update window size on resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsnext ? "X" : "O";
    setSquares(nextSquares);
    setXIsnext(!xIsnext);
  }

  const winner = calculateWinner(squares);
  let status;

  useEffect(() => {
    if (winner) {
      setShowConfetti(true);
      if (winner === "X") setXscore((prev) => prev + 1);
      if (winner === "O") setOscore((prev) => prev + 1);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [winner]);

  if (winner) {
    const winnericon = winner === "X"? currenttheme.X.icon : currenttheme.O.icon;
    status = `🏆 Winner: Player ${winnericon} 🎉`;
  } else if (!squares.includes(null)) {
    status = "It's a draw! 😅";
  } else {
    const currentPlayerIcon = xIsnext ? currenttheme.X.icon : currenttheme.O.icon;
  status = `👉 Player ${currentPlayerIcon} 👈`;
    
  }

  function restart() {
    setSquares(Array(9).fill(null));
    setXIsnext(true);
    setShowConfetti(false);
  }

  function play() {
    setSquares(Array(9).fill(null));
    setXIsnext(true);
    setShowConfetti(false);
    setXscore(0);
    setOscore(0);
  }

  return (
    <div className="bg-gradient-to-tr from-blue-300 via-purple-200 to-pink-300 h-screen flex flex-col items-center justify-around">
      {showConfetti && (
        <Confetti
          recycle={false}
          numberOfPieces={400}
          width={windowSize.width}
          height={windowSize.height}
        />
      )}

      {/* Header */}
      <div className="flex flex-col justify-end items-center md:flex-row md:justify-evenly gap-5 w-full">
        <div className="flex flex-row gap-7">

          <div className="relative">
            <button
              className="text-3xl bg-transparent md:text-4xl p-2 hover:text-5xl hover:transition-transform hover:shadow-xl  hover:bg-white rounded"
              onClick={() => setMenuopen(!menuopen)}
            >
              🏪
            </button>
            {menuopen && (
              <div className="absolute top-full left-0 bg-gradient-to-r from-blue-200 to-purple-200 border-2 border-black shadow-lg p-4 flex flex-col gap-2 z-50 rounded-lg" >
                {themes.map((theme) => (
                  <button
                    key={theme.name}
                    className="px-4 py-2 text-white bg-purple-600 hover:scale-90 rounded"
                    onClick={() => {
                      setCurrenttheme(theme);
                      setMenuopen(false);
                       setSquares(Array(9).fill(null));
                       setXIsnext(true);
                       setShowConfetti(false);
                        setXscore(0);
                        setOscore(0);
                    }}
                  >
                    {theme.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={play}
            className="px-6 py-3 bg-purple-600 text-white text-xl font-bold rounded-lg shadow-md hover:scale-105 transition-transform"
          >
            New Game
          </button>
          <button
            onClick={restart}
            className="px-6 py-3 bg-purple-600 text-white text-xl font-bold rounded-lg shadow-md hover:scale-105 transition-transform"
          >
            Restart
          </button>
        </div>
        <div className="flex flex-row gap-7">
          <div className="text-3xl md:text-4xl lg:text-5xl">❌/⭕</div>
          <h1
            className="font-semibold text-4xl md:text-5xl lg:text-7xl"
            style={{ fontFamily: "Quicksand, sans-serif" }}
          >
            Tic Tac Toe
          </h1>
        </div>
        <div className="flex gap-5 text-2xl font-bold">
          <div className="text-red-600">Player {currenttheme.X.icon}: {xscore}</div>
          <div className="text-blue-600">Player {currenttheme.O.icon}: {oscore}</div>
        </div>
      </div>

      {/* Game Grid */}
      <div className="flex items-center justify-center w-screen">
        <div className="grid grid-cols-3 gap-3">
          {squares.map((value, i) => (
            <Square key={i} value={value} onSquareClick={() => handleClick(i)} theme={currenttheme} />
          ))}
        </div>
      </div>

      {/* Status */}
      <div className="text-5xl p-5 font-semibold text-center">{status}</div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
