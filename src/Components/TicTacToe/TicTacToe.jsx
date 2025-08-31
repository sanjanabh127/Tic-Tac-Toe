import React, { useState } from "react";
import "./TicTacToe.css";
import circle_icon from "../Assests/_circle.png";
import cross_icon from "../Assests/_cross.jpg";

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill("")); // 9 empty cells
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [winner, setWinner] = useState(null);

  const toggle = (index) => {
    if (lock || board[index] !== "") return; // prevent overwrite / lock

    const newBoard = [...board];
    newBoard[index] = count % 2 === 0 ? "x" : "o";
    setBoard(newBoard);
    setCount(count + 1);

    checkWin(newBoard); // ✅ pass updated board to check
  };

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setCount(0);
    setLock(false);
    setWinner(null);
  };

  const checkWin = (board) => {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // cols
      [0, 4, 8],
      [2, 4, 6], // diagonals
    ];

    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        won(board[a]);
        return;
      }
    }
  };

  const won = (player) => {
    setWinner(player);
    setLock(true);
  };

  return (
    <div className="container">
      <h1 className="title">
        Tic Tac Toe Game In <span>React</span>
      </h1>

      {winner && (
        <h2 className="winner">
           {winner === "x" ? "Cross (X)" : "Circle (O)"} Wins!
        </h2>
      )}

      <div className="board">
        {/* Row 1 */}
        <div className="row">
          {[0, 1, 2].map((i) => (
            <div key={i} className="boxes" onClick={() => toggle(i)}>
              {board[i] === "x" && <img src={cross_icon} alt="X" />}
              {board[i] === "o" && <img src={circle_icon} alt="O" />}
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="row">
          {[3, 4, 5].map((i) => (
            <div key={i} className="boxes" onClick={() => toggle(i)}>
              {board[i] === "x" && <img src={cross_icon} alt="X" />}
              {board[i] === "o" && <img src={circle_icon} alt="O" />}
            </div>
          ))}
        </div>

        {/* Row 3 */}
        <div className="row">
          {[6, 7, 8].map((i) => (
            <div key={i} className="boxes" onClick={() => toggle(i)}>
              {board[i] === "x" && <img src={cross_icon} alt="X" />}
              {board[i] === "o" && <img src={circle_icon} alt="O" />}
            </div>
          ))}
        </div>
      </div>

      <button className="reset" onClick={resetGame}>
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
