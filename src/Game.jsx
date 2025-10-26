import React, { useState } from 'react'
import Board from './Board'

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove]

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove)
  }

  const winner = calculateWinner(currentSquares)
  const isDraw = !winner && currentSquares.every(square => square !== null)

  let status
  if (winner) {
    status = `🏆 Vencedor: ${winner}`
  } else if (isDraw) {
    status = '😅 Empate!'
  } else {
    status = `👉 Próximo jogador: ${xIsNext ? 'X' : 'O'}`
  }

  const moves = history.map((_, move) => {
    const description = move ? `Ir para jogada #${move}` : 'Reiniciar jogo'
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  })

  return (
    <div className="game">
      <h1 className="title">Tic Tac Toe</h1>
      <div className="game-content">
        <div className="game-board">
          <div className="status">{status}</div>
          <Board
            squares={currentSquares}
            onClick={(i) => {
              if (winner || currentSquares[i]) return
              const nextSquares = currentSquares.slice()
              nextSquares[i] = xIsNext ? 'X' : 'O'
              handlePlay(nextSquares)
            }}
          />
        </div>

        <div className="game-info">
          <ol>{moves}</ol>
        </div>
      </div>
    </div>
  )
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
  ]
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}
