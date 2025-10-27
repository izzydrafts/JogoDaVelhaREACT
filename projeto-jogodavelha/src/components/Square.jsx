
import React from 'react'

// Componente que representa cada quadrado do tabuleiro
export default function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  )
}
