import { useGameContext } from '@/hooks'

export function Footer() {
  const { restart, suggest, gameState } = useGameContext()
  const isPlaying = gameState === 'playing'

  return (
    <footer className='glass mx-auto w-full max-w-3/4 py-1 lg:py-1.5'>
      <button
        type='button'
        className='cursor-pointer rounded-lg px-4 py-2 font-semibold uppercase ring ring-white/50 hover:opacity-90'
        onClick={isPlaying ? suggest : restart}
      >
        {isPlaying ? '💡 Suggest' : '🏁 Restart'}
      </button>
    </footer>
  )
}
