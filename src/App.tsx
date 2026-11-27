import { Board } from '@/components'
import { GameProvider } from '@/providers'

function App() {
  return (
    <main className='grow p-4'>
      <GameProvider>
        <div className='mx-auto w-full max-w-lg space-y-1 text-center text-white landscape:max-w-[30vw]'>
          <header className='rounded-2xl py-1 glass-surface glass glass-strength-5 lg:py-1.5'>Header</header>
          <Board />
          <footer className='rounded-2xl py-1 glass-surface glass glass-strength-5 lg:py-1.5'>Footer</footer>
        </div>
      </GameProvider>
    </main>
  )
}

export default App
