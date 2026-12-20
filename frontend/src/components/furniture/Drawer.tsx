interface DrawerProps {
  width: number
  height: number
  position: [number, number, number]
  hasLock?: boolean
}

export default function Drawer({
  width,
  height,
  position,
  hasLock = false,
}: DrawerProps) {
  const thickness = 0.02
  const handleWidth = 0.14
  const handleHeight = 0.035
  const handleDepth = 0.035
  const lockRadius = 0.012
  const lockDepth = 0.006

  return (
    <group position={position}>
      {/* Drawer front */}
      <mesh position={[0, 0, thickness / 2]}>
        <boxGeometry args={[width, height, thickness]} />
        <meshStandardMaterial color="#A96539" />
      </mesh>

      {/* Wooden handle */}
      <mesh position={[0, 0, thickness + handleDepth / 2]}>
        <boxGeometry args={[handleWidth, handleHeight, handleDepth]} />
        <meshStandardMaterial color="#C1844E" />
      </mesh>

      {/* Brass lock */}
      {hasLock && (
        <mesh
          position={[0, height / 2 - 0.03, thickness + lockDepth / 2]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[lockRadius, lockRadius, lockDepth, 24]} />
          <meshStandardMaterial
            color="#D4AF64"
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      )}
    </group>
  )
}