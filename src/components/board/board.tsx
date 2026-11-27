import { useGameContext } from '@/hooks'

export function Board() {
  const { board } = useGameContext()

  return (
    <div className='grid aspect-square grid-cols-4 grid-rows-4 gap-2.5 rounded-2xl border-2 border-mist-700 p-2.5 lg:gap-3.5 lg:p-3.5'>
      {board.map((_, index) => (
        <button
          className='cursor-pointer rounded-full border border-mist-700 bg-white text-black transition-all enabled:active:translate-y-px'
          key={crypto.randomUUID()}
          type='button'
        >
          {index + 1}
        </button>
      ))}
    </div>
  )
}
