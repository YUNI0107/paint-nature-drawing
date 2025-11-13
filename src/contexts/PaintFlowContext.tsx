import { createContext, useContext } from 'react'

type PaintFlowContextType = {
  paintMode: boolean
  setPaintMode: (mode: boolean) => void
  debugMode: boolean
  setDebugMode: (mode: boolean) => void
}

export const PaintFlowContext = createContext<PaintFlowContextType>({
  paintMode: false,
  setPaintMode: () => {},
  debugMode: false,
  setDebugMode: () => {},
})

export const usePaintFlowContext = () => useContext(PaintFlowContext)
