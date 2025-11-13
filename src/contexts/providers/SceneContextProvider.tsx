import { useCallback, useState, type ReactNode } from 'react'
import { SceneContext } from '../SceneContext'

export function SceneContextProvider({ children }: { children: ReactNode }) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null)
  const setCanvasRef = useCallback((el: HTMLCanvasElement | null) => {
    setCanvas(el)
  }, [])

  return <SceneContext value={{ canvas, setCanvasRef }}>{children}</SceneContext>
}
