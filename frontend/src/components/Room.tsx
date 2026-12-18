export default function Room() {

const width = 4
const depth = 4
const height = 2.8
const thickness = 0.1

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[4, 0.1, 4]} />
        <meshStandardMaterial color="#C79B70" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 1.4, -2.05]}>
        <boxGeometry args={[4, 2.8, 0.1]} />
        <meshStandardMaterial color="#E8DCCB" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-2.05, 1.4, 0]}>
        <boxGeometry args={[0.1, 2.8, 4]} />
        <meshStandardMaterial color="#E8DCCB" />
      </mesh>

    </group>
  )
}