import type { ReactNode } from 'react'

export function Container({ children }: { children: ReactNode }) {
  return (
    <div className='mx-auto w-full max-w-lg space-y-1.5 text-center text-white duration-100 landscape:max-w-[30vw]'>
      {children}
    </div>
  )
}
