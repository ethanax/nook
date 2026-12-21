import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { MathUtils } from 'three'
import BedroomScene from './scenes/BedroomScene'
import Lighting from './components/Lighting'

export default function App() {
  return (
    <Canvas
      shadows="percentage"
      camera={{ position: [7, 7, 9], fov: 42 }}
      frameloop="demand"
    >
      <Lighting />

      <BedroomScene />

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        zoomSpeed={0.8}
        target={[0, 1, 0]}
        minDistance={1.5}
        maxDistance={16}
        minPolarAngle={MathUtils.degToRad(30)}
        maxPolarAngle={MathUtils.degToRad(75)}
        minAzimuthAngle={-Infinity}
        maxAzimuthAngle={Infinity}
      />
    </Canvas>
  )
}