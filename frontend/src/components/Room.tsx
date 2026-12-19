export default function Room() {

const width = 4
const depth = 4
const height = 2.8
const thickness = 0.1

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -thickness / 2, 0]}>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color="#C79B70" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, height / 2, -(depth + thickness) / 2]}>
        <boxGeometry args={[width, height, thickness]} />
        <meshStandardMaterial color="#E8DCCB" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-(width + thickness) / 2, height / 2, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color="#E8DCCB" />
      </mesh>

    </group>
  )
}