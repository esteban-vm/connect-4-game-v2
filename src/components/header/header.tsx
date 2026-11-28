import { useGameContext } from '@/hooks'

export function Header() {
  const { player, winner, gameState } = useGameContext()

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
    <header className='glass mx-auto w-full max-w-3/4 py-1 text-lg font-semibold uppercase lg:py-1.5'>{label}</header>
  )
}
