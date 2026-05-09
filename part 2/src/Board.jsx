import { useState } from 'react';
import './Board.css'

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function calculateWinner(squares){
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], 
                [0, 3, 6], [1, 4, 7], [2, 5, 8],
                [0, 4, 8], [2, 4, 6],];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  return null;
}

export default function Board({ }) {
  const [xIsNext, setXIsNext] = useState(true); 
  const [squares, setSquares] = useState(Array(9).fill(null));

  const [scores, setScores] = useState({ X: 0, O: 0});
  const winner = calculateWinner(squares);

  function handleNewGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  function updateScores(newWinner){
    setScores(function(prevScores){
      let updatedScores = {
        X: prevScores.X,
        O: prevScores.O
      };

      if(newWinner === 'X'){
        updatedScores.X = updatedScores.X + 1;
      }
      else{
        updatedScores.O = updatedScores.O + 1;
      }

      return updatedScores;
    });
  }

  function handleClick(i) {
    
    if(squares[i] || winner) return;

    const nextSquares = squares.slice();
    
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    setSquares(nextSquares);
    setXIsNext(!xIsNext); 

    const currentWinner = calculateWinner(nextSquares);
    if(currentWinner){
      updateScores(currentWinner);
    }
  }

  let status;
  const isBoardFull = !squares.includes(null);
  if(winner){
    status = "Winner: " + winner;
  } 
  else if(isBoardFull){
    status = "Tie!";
  }
  else{
    if(xIsNext){
      status = "Next Player: X";
    }
    else{
      status = "Next Player: O";
    }
  }

  return (
    <>
      <div className="scoreboard">
        <p>Score X: {scores.X}</p>
        <p>Score O: {scores.O}</p>
      </div>

      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>

      <button onClick={handleNewGame}>
        New Game
      </button>
    </>
  );
}