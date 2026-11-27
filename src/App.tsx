import { Board } from './components'
import { GameProvider } from './providers'

function App() {
  return (
    <main className='flex absolute inset-0 bg-fixed bg-center bg-cover bg-[url(/background.webp)] bg-no-repeat flex-col items-center justify-center p-4'>
      <GameProvider>
        <div className='text-center landscape:max-w-[30vw] text-white w-full max-w-lg space-y-1'>
          <header className='rounded-2xl glass glass-surface glass-strength-5 py-1 lg:py-1.5'>Header</header>
          <Board />
          <footer className='rounded-2xl glass glass-surface glass-strength-5 py-1 lg:py-1.5'>Footer</footer>
        </div>
      </GameProvider>
    </main>
  )
}

export default App
