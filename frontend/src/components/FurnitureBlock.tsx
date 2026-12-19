interface FurnitureBlockProps {
  size: [number, number, number]
  position: [number, number, number]
  color: string
}

export default function FurnitureBlock({
  size,
  position,
  color,
}: FurnitureBlockProps) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}