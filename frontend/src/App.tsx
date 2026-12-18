import { Canvas } from '@react-three/fiber'
import Cube from './components/Cube'

export default function App() {
  return (
    <Canvas camera={{ position: [3, 2, 4], fov: 40 }} frameloop="demand">
      <ambientLight intensity={1.2} />
      <directionalLight position={[-2, 5, 3]} intensity={2.5} />
      <Cube />
    </Canvas>
  )
}
