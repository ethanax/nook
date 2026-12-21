import { RoundedBox } from '@react-three/drei'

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
      <RoundedBox
        args={[width, height, thickness]}
        position={[0, 0, thickness / 2]}
        radius={0.005}
        smoothness={2}
        bevelSegments={2}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#A96539"
          roughness={0.55}
          metalness={0}
        />
      </RoundedBox>

      {/* Wooden handle */}
      <RoundedBox
        args={[handleWidth, handleHeight, handleDepth]}
        position={[0, 0, thickness + handleDepth / 2]}
        radius={0.008}
        smoothness={3}
        bevelSegments={3}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#C1844E"
          roughness={0.45}
          metalness={0}
        />
      </RoundedBox>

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