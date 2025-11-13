import { useState, type ReactNode } from 'react'
import { PaintFlowContext } from '../PaintFlowContext'

function PaintFlowProvider({ children }: { children: ReactNode }) {
  const [paintMode, setPaintMode] = useState<boolean>(false)
  const [debugMode, setDebugMode] = useState<boolean>(false)

  return (
    <PaintFlowContext
      value={{
        paintMode,
        setPaintMode,
        debugMode,
        setDebugMode,
      }}
    >
      {children}
    </PaintFlowContext>
  )
}

export default PaintFlowProvider
