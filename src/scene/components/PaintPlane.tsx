import * as THREE from 'three'

function PaintPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="lightblue" side={THREE.DoubleSide} />
    </mesh>
  )
}

export default PaintPlane
