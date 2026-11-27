import { useGameContext } from '@/hooks'

export function Board() {
  const { board } = useGameContext()

  return (
    <div className='grid glass aspect-square glass-surface glass-strength-5 grid-cols-4 grid-rows-4 gap-2.5 rounded-2xl p-2.5 lg:gap-3.5 lg:p-3.5 '>
      {board.map(() => (
        <button
          className='cursor-pointer ring ring-mist-700 bg-white rounded-full transition-all enabled:active:translate-y-px'
          key={crypto.randomUUID()}
          type='button'
        ></button>
      ))}
    </div>
  )
}
