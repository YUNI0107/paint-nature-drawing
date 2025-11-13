import { Canvas } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import PaintPlane from './components/PaintPlane'
import { usePaintFlowContext } from '../contexts/PaintFlowContext'

function Scene() {
  const { paintMode } = usePaintFlowContext()
  const controlEnabled = !paintMode

  return (
    <Canvas camera={{ position: [0, 5, 10], fov: 75 }}>
      <ambientLight intensity={Math.PI / 2} />
      <directionalLight position={[-10, 10, -10]} intensity={Math.PI} />
      <CameraControls makeDefault enabled={controlEnabled} />
      <PaintPlane />
    </Canvas>
  )
}

export default Scene
