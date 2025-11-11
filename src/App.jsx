import { useState } from "react";

function Square({ value, onSquareClick, isWinning }) {
  return (
    <button
      className={`square ${isWinning ? "square-win" : ""}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}


function Board({ xIsNext, squares, onPlay, winningLine, isDraw }) {
  function handleClick(i) {

    if (squares[i] || winningLine || isDraw) {
      return;
    }
    
    const nextSquares = squares.slice();
    
    nextSquares[i] = xIsNext ? "X" : "O";
    
    onPlay(nextSquares);
  }

  
  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo ? winnerInfo.winner : null;

  
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (isDraw) {
    status = "Draw";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      <div
        className={`status ${winner ? "status-win" : ""} ${
          isDraw ? "status-draw" : ""
        }`}
      >
        {status}
      </div>
      {}
      <div className="board-row">
        <Square
          value={squares[0]}
          onSquareClick={() => handleClick(0)}
          isWinning={winningLine?.includes(0)}
        />
        <Square
          value={squares[1]}
          onSquareClick={() => handleClick(1)}
          isWinning={winningLine?.includes(1)}
        />
        <Square
          value={squares[2]}
          onSquareClick={() => handleClick(2)}
          isWinning={winningLine?.includes(2)}
        />
      </div>
      {}
      <div className="board-row">
        <Square
          value={squares[3]}
          onSquareClick={() => handleClick(3)}
          isWinning={winningLine?.includes(3)}
        />
        <Square
          value={squares[4]}
          onSquareClick={() => handleClick(4)}
          isWinning={winningLine?.includes(4)}
        />
        <Square
          value={squares[5]}
          onSquareClick={() => handleClick(5)}
          isWinning={winningLine?.includes(5)}
        />
      </div>
      {}
      <div className="board-row">
        <Square
          value={squares[6]}
          onSquareClick={() => handleClick(6)}
          isWinning={winningLine?.includes(6)}
        />
        <Square
          value={squares[7]}
          onSquareClick={() => handleClick(7)}
          isWinning={winningLine?.includes(7)}
        />
        <Square
          value={squares[8]}
          onSquareClick={() => handleClick(8)}
          isWinning={winningLine?.includes(8)}
        />
      </div>
    </>
  );
}

function App() {
  
  const [xIsNext, setXIsNext] = useState(true);
  
  const [squares, setSquares] = useState(Array(9).fill(null));
  
  const [winningLine, setWinningLine] = useState(null);
  
  const [isDraw, setIsDraw] = useState(false);
 
  const [matches, setMatches] = useState([]);
  
  const [score, setScore] = useState({
    X: 0,
    O: 0,
    draws: 0,
  });

  function handlePlay(nextSquares) {
    setSquares(nextSquares);

   
    const result = calculateWinner(nextSquares);
    if (result) {
      setWinningLine(result.line);
      setIsDraw(false);

      
      setMatches((prev) => [
        { id: prev.length + 1, result: `Winner: ${result.winner}` },
        ...prev,
      ]);

      
      setScore((prev) => ({
        ...prev,
        [result.winner]: prev[result.winner] + 1,
      }));

      
      return;
    }

    
    if (nextSquares.every((sq) => sq !== null)) {
      setIsDraw(true);
      setWinningLine(null);
      setMatches((prev) => [
        { id: prev.length + 1, result: "Draw" },
        ...prev,
      ]);
      setScore((prev) => ({
        ...prev,
        draws: prev.draws + 1,
      }));
      return;
    }

    
    setXIsNext((prev) => !prev);
  }

  function handleRestart() {
    
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setWinningLine(null);
    setIsDraw(false);
  }

  
  const boardStateClass = winningLine
    ? "board-win"
    : isDraw
    ? "board-draw"
    : "";

  return (
    <div className="app">
      <div className="game-shell">
        {}
        <header className="app-header">
          <div>
            <h1>Tic Tac Pro</h1>
            <p>Minimal react game</p>
          </div>
        </header>

        <div className="game-container">
          {}
          <div className={`game-board ${boardStateClass}`}>
            <Board
              xIsNext={xIsNext}
              squares={squares}
              onPlay={handlePlay}
              winningLine={winningLine}
              isDraw={isDraw}
            />
            <button className="restart" onClick={handleRestart}>
              Restart game
            </button>
          </div>

          {}
          <div className="side-panel">
            <div className="score-cards">
              <div className="score-card score-x">
                <span>Player X</span>
                <strong>{score.X}</strong>
              </div>
              <div className="score-card score-o">
                <span>Player O</span>
                <strong>{score.O}</strong>
              </div>
              <div className="score-card score-d">
                <span>Draws</span>
                <strong>{score.draws}</strong>
              </div>
            </div>

            <div className="score-panel">
              <h2>Matches</h2>
              {matches.length === 0 ? (
                <p className="muted">No matches yet.</p>
              ) : (
                <ul className="match-list">
                  {matches.map((m) => (
                    <li
                      key={m.id}
                      className={m.result.includes("Winner") ? "win" : "draw"}
                    >
                      <span className="match-id">#{m.id}</span>
                      <span>{m.result}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;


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
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}
