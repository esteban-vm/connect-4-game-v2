import { useGameContext } from '@/hooks'
import type { Position } from '@/types/game'
import { Cell } from './cell'

export function Board() {
  const { board } = useGameContext()

  return (
    <div className='glass grid aspect-square grid-cols-4 grid-rows-4 gap-2.5 p-2.5 lg:gap-3.5 lg:p-3.5'>
      {board.map((player, position) => (
        <Cell key={crypto.randomUUID()} position={position as Position} player={player} />
      ))}
    </div>
  )
}
