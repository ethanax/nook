interface DoorProps {
  position: [number, number, number]
}

export default function Door({ position }: DoorProps) {
  const width = 0.85
  const height = 2.05
  const thickness = 0.04

  return (
    <group position={position}>
      {/* Door */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, thickness]} />
        <meshStandardMaterial color="#F4F0E8" />
      </mesh>

      {/* Door handle */}
      <mesh position={[width / 2 - 0.08, 1, -0.05]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          color="#B5A58A"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}
