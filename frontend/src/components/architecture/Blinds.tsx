type BlindsProps = {
  width: number
  height: number
}

export default function Blinds({
  width,
  height,
}: BlindsProps) {
  const slatCount = 40
  const coverage = 0.94
  const coveredHeight = height * coverage
  const slatHeight = coveredHeight / slatCount

  return (
    <group>
      {/* Headrail */}
      <mesh position={[0, height - 0.02, 0.035]}>
        <boxGeometry args={[width, 0.04, 0.04]} />
        <meshStandardMaterial color="#EAE6DD" />
      </mesh>

      {/* Individual folds */}
      {Array.from({ length: slatCount }, (_, i) => (
        <mesh
          key={i}
          position={[
            0,
            height - slatHeight * (i + 0.5),
            0.025,
          ]}
          rotation={[0.18, 0, 0]}
        >
          <boxGeometry
            args={[width - 0.01, slatHeight, 0.012]}
          />
          <meshStandardMaterial
            color="#E5E1D7"
            roughness={0.9}
          />
        </mesh>
      ))}

      {/* Bottom rail */}
      <mesh
        position={[0, height - coveredHeight, 0.03]}
      >
        <boxGeometry args={[width, 0.025, 0.025]} />
        <meshStandardMaterial color="#D8D4CB" />
      </mesh>
    </group>
  )
}