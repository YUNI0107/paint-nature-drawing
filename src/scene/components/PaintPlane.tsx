import type { ThreeEvent } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { usePaintFlowContext } from '../../contexts/PaintFlowContext'
import { useSceneContext } from '../../contexts/SceneContext'

function PaintPlane() {
  const [painting, setPainting] = useState<boolean>(false)
  const textureRef = useRef<THREE.CanvasTexture | null>(null)
  const { canvas } = useSceneContext()
  const { paintMode, setPaintMode } = usePaintFlowContext()

  const handleDoubleClick = () => {
    setPaintMode(!paintMode)
  }

  const handlePointerDown = () => {
    if (paintMode) setPainting(true)
  }

  useEffect(() => {
    const handlePointerUp = () => {
      if (paintMode) setPainting(false)
    }

    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)

    return () => {
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [paintMode, painting])

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    if (!painting || !canvas || !textureRef.current) return

    if (event.uv) {
      const pixelX = event.uv.x * canvas.width
      const pixelY = (1 - event.uv.y) * canvas.height
      const context = canvas.getContext('2d')
      if (context) {
        context.moveTo(pixelX, pixelY)
        context.strokeStyle = 'red'
        context.lineWidth = 5
        context.lineTo(pixelX + 1, pixelY + 1)
        context.stroke()
      }

      textureRef.current.needsUpdate = true
    }
  }

  return (
    <mesh
      onDoubleClick={handleDoubleClick}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={[10, 10]} />
      <meshBasicMaterial side={THREE.DoubleSide}>
        <canvasTexture ref={textureRef} attach="map" image={canvas} />
      </meshBasicMaterial>
    </mesh>
  )
}

export default PaintPlane
