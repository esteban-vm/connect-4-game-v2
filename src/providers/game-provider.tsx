import type { Position } from '@/types/game'
import { useState, type ReactNode } from 'react'
import { DEFAULT_GAME_VALUES } from '@/lib/constants'
import { isWin, isDraw, makeComputedMove } from '@/lib/utils'
import { GameContext } from '@/contexts'

export function GameProvider({ children }: { children: ReactNode }) {
  const [board, setBoard] = useState(DEFAULT_GAME_VALUES.board)
  const [player, setPlayer] = useState(DEFAULT_GAME_VALUES.player)
  const [winner, setWinner] = useState(DEFAULT_GAME_VALUES.winner)
  const [gameState, setGameState] = useState(DEFAULT_GAME_VALUES.gameState)

  const makeMove = (position: Position) => {
    if (board[position] !== 0 || gameState !== 'playing') return
    navigator.vibrate?.(10)

    const newBoard = board.map((previousPlayer, previousPosition) =>
      previousPosition === position ? player : previousPlayer
    )

    setBoard(newBoard)
    setPlayer(player === 1 ? 2 : 1)

    if (isWin(newBoard)) {
      setGameState('win')
      setWinner(player)
    } else if (isDraw(newBoard)) {
      setGameState('draw')
      setWinner(0)
    }
  }

  const restart = () => {
    setBoard(DEFAULT_GAME_VALUES.board)
    setPlayer(DEFAULT_GAME_VALUES.player)
    setWinner(DEFAULT_GAME_VALUES.winner)
    setGameState(DEFAULT_GAME_VALUES.gameState)
  }

  const suggest = () => {
    makeMove(makeComputedMove(board))
  }

  return (
    <GameContext.Provider value={{ board, player, winner, gameState, makeMove, restart, suggest }}>
      {children}
    </GameContext.Provider>
  )
}
