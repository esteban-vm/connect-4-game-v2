import type { GameContext, PlayerState } from '@/types/game'

export const GAME_BOARD = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const

export const DEFAULT_GAME_VALUES: GameContext = {
  board: Array<PlayerState>(GAME_BOARD.length).fill(0),
  player: 1,
  winner: 0,
  gameState: 'playing',
  makeMove: () => {},
  restart: () => {},
  suggest: () => {},
}
