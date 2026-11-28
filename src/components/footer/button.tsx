import { useGameContext } from '@/hooks'

export function Button() {
  const { restart, suggest, gameState } = useGameContext()
  const isPlaying = gameState === 'playing'

  return (
    <button
      type='button'
      className='cursor-pointer rounded-lg px-4 py-2 font-semibold uppercase ring ring-white/50 select-none hover:opacity-90'
      onClick={isPlaying ? suggest : restart}
    >
      {isPlaying ? '💡 Suggest' : '🏁 Restart'}
    </button>
  )
}
