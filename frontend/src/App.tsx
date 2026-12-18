import { Canvas } from '@react-three/fiber'
import Room from './components/Room'

export default function App() {
  return (
    <Canvas camera={{ position: [7, 7, 10], fov: 42 }} frameloop="demand">
      <ambientLight intensity={1.2} />
      <directionalLight position={[-2, 5, 3]} intensity={2.5} />
      <Room />
    </Canvas>
  )
}
