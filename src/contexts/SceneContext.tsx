import { createContext, useContext } from 'react'

type SceneContextType = {
  canvas: HTMLCanvasElement | null
  setCanvasRef: (canvas: HTMLCanvasElement | null) => void
}

export const SceneContext = createContext<SceneContextType>({
  canvas: null,
  setCanvasRef: () => {},
})

export const useSceneContext = () => useContext(SceneContext)
