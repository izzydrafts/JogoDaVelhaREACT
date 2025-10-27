import React from 'react'
import Square from './Square'

// Componente que representa o tabuleiro
export default function Board({ squares, onClick }) {
  return (
    <div className="board">
      {[0, 1, 2].map(row => (
        <div key={row} className="board-row">
          <Square value={squares[row * 3 + 0]} onClick={() => onClick(row * 3 + 0)} />
          <Square value={squares[row * 3 + 1]} onClick={() => onClick(row * 3 + 1)} />
          <Square value={squares[row * 3 + 2]} onClick={() => onClick(row * 3 + 2)} />
        </div>
      ))}
    </div>
  )
}

