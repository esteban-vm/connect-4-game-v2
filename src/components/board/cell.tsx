import { useGameContext } from '@/hooks'
import type { PlayerState, Position } from '@/types/game'
import clsx from 'clsx'

interface CellProps {
  position: Position
  player: PlayerState
}

export function Cell({ player, position }: CellProps) {
  const { makeMove, gameState } = useGameContext()

  return (
    <button
      className={clsx(
        player === 1 ? 'bg-red-500' : player === 2 ? 'bg-blue-500' : 'bg-white',
        player === 0 && 'cursor-pointer enabled:hover:opacity-80 enabled:active:translate-y-px',
        'rounded-full border-2 border-black transition-all disabled:cursor-not-allowed disabled:opacity-80'
      )}
      type='button'
      onClick={() => makeMove(position)}
      disabled={gameState !== 'playing'}
    />
  )
}
