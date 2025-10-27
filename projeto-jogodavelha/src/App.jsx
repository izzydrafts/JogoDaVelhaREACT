import React, { useState } from 'react'
import Board from './components/Board'

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)

  // Função que calcula o vencedor
  function calculateWinner(squares) {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ]
    for (let [a,b,c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  const winner = calculateWinner(squares)
  const isDraw = !winner && !squares.includes(null)

  // Função chamada ao clicar em um quadrado
  function handleClick(i) {
    if (squares[i] || winner || isDraw) return

    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    setSquares(nextSquares)
    setXIsNext(!xIsNext)
  }

  // Reinicia o jogo
  function resetGame() {
    setSquares(Array(9).fill(null))
    setXIsNext(true)
  }

  // Define o status mostrado na tela
  const status = winner
    ? `Vencedor: ${winner}`
    : isDraw
    ? 'Empate!'
    : `Próximo jogador: ${xIsNext ? 'X' : 'O'}`

  return (
    <div className="app">
      <h1>Jogo da Velha</h1>
      <Board squares={squares} onClick={handleClick} />
      <p>{status}</p>
      <button onClick={resetGame}>Reiniciar</button>
    </div>
  )
}
