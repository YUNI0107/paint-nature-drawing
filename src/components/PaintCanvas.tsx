import { useEffect } from 'react'
import { cn } from '../lib/utils'
import { useSceneContext } from '../contexts/SceneContext'
import { usePaintFlowContext } from '../contexts/PaintFlowContext'

function PaintCanvas() {
  const { canvas, setCanvasRef } = useSceneContext()
  const { debugMode } = usePaintFlowContext()

  useEffect(() => {
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (context) {
      context.fillStyle = 'yellow'
      context.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [canvas])

  return (
    <canvas
      className={cn('border-k absolute top-2 left-2 h-60 w-60', {
        hidden: debugMode,
      })}
      id="paint-canvas"
      ref={setCanvasRef}
    />
  )
}

export default PaintCanvas
