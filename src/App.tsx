import { Board, Header } from '@/components'
import { GameProvider } from '@/providers'

function App() {
  return (
    <main className='grow p-4'>
      <GameProvider>
        <div className='mx-auto w-full max-w-lg space-y-1.5 text-center text-white landscape:max-w-[30vw]'>
          <Header />
          <Board />
        </div>
      </GameProvider>
    </main>
  )
}

export default App
