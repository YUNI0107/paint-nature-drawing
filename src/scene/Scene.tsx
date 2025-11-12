import { Canvas } from '@react-three/fiber'
import { CameraControls } from '@react-three/drei'
import PaintPlane from './components/PaintPlane'

function Scene() {
  return (
    <Canvas>
      <ambientLight intensity={Math.PI / 2} />
      <directionalLight position={[-10, 10, -10]} intensity={Math.PI} />
      <CameraControls makeDefault />
      <PaintPlane />
    </Canvas>
  )
}

export default Scene
