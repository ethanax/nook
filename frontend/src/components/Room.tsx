import { ROOM } from '../constants/dimensions'

export default function Room() {
  const { width, depth, height, thickness } = ROOM

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -thickness / 2, 0]}>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color="#D8C5AA" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, height / 2, -(depth + thickness) / 2]}>
        <boxGeometry args={[width, height, thickness]} />
        <meshStandardMaterial color="#E8D6BF" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-(width + thickness) / 2, height / 2, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color="#E8D6BF" />
      </mesh>
    </group>
  )
}