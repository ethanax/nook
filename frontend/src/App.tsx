import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { MathUtils } from 'three'
import BedroomScene from './scenes/BedroomScene'

export default function App() {
  return (
    <Canvas camera={{ position: [7, 7, 9], fov: 42 }} frameloop="demand">
      <ambientLight intensity={1.2} />
      <directionalLight position={[-2, 5, 3]} intensity={2.5} />

      <BedroomScene />

      <OrbitControls 
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        zoomSpeed={0.8}
        target={[0, 1, 0]}
        minDistance={4}
        maxDistance={16}
        minPolarAngle={MathUtils.degToRad(30)}
        maxPolarAngle={MathUtils.degToRad(75)}
        minAzimuthAngle={MathUtils.degToRad(-10)}
        maxAzimuthAngle={MathUtils.degToRad(100)}
      />
    </Canvas>
  )
}
