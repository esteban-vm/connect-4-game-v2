import { Board, Container, Footer, Header } from '@/components'
import { GameProvider } from '@/providers'

export default function App() {
  return (
    <main className='grow p-4'>
      <GameProvider>
        <Container>
          <Header />
          <Board />
          <Footer />
        </Container>
      </GameProvider>
    </main>
  )
}
