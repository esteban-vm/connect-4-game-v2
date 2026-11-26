import type { GAME_BOARD } from '@/lib/constants'

export type PlayerState = 0 | 1 | 2
export type GameState = 'playing' | 'win' | 'draw'
export type Position = (typeof GAME_BOARD)[number]
