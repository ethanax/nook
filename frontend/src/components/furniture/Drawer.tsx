interface DrawerProps {
  width: number
  height: number
  position: [number, number, number]
}

export default function Drawer({
  width,
  height,
  position,
}: DrawerProps) {
  const thickness = 0.02

  return (
    <group position={position}>
      {/* Drawer front */}
      <mesh position={[0, 0, thickness / 2]}>
        <boxGeometry args={[width, height, thickness]} />
        <meshStandardMaterial color="#A96539" />
      </mesh>
    </group>
  )
}