import { useGameContext } from '@/hooks'
import clsx from 'clsx'

export function Header() {
  const { player, winner, gameState } = useGameContext()
  const isWin = gameState === 'win'

  let label: string

  switch (gameState) {
    case 'playing':
      label = `Player ${player} Turn`
      break
    case 'win':
      label = `Player ${winner} Wins!`
      break
    case 'draw':
      label = 'Game is a Draw!'
  }

  return (
    <header className='glass mx-auto w-full max-w-3/4 py-1 lg:py-1.5'>
      <span
        className={clsx(
          'text-lg font-semibold uppercase',
          isWin ? 'motion-safe:animate-pulse' : 'animate-none',
          isWin && { 'text-red-400': winner === 1, 'text-blue-400': winner === 2 }
        )}
      >
        {label}
      </span>
    </header>
  )
}
