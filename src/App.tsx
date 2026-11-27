import { Board } from './components'
import { GameProvider } from './providers'

function App() {
  return (
    <main className='flex h-fit min-h-screen bg-fixed bg-center bg-cover bg-[url(/background.webp)] bg-no-repeat flex-col items-center justify-center p-4'>
      <GameProvider>
        <Board />
      </GameProvider>
    </main>
  )
}

export default App
