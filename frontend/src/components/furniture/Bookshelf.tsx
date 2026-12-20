import { BOOKSHELF } from '../../constants/dimensions'

export default function Bookshelf() {
  const { width, height, depth } = BOOKSHELF
  const boardThickness = 0.03
  const panelHeight = height - boardThickness
  const panelOffset = width / 2 - boardThickness / 2
  const shelfWidth = width - boardThickness * 2
  const compartmentCount = 4
  const bottomClearance = 0.06
  const availableHeight = panelHeight - bottomClearance
  const shelfSpacing = availableHeight / compartmentCount
  const shelfPositions = Array.from(
    { length: compartmentCount },
    (_, index) => bottomClearance + boardThickness / 2 + index * shelfSpacing
  )

  return (
    <group>
      {/* Top board */}
      <mesh position={[0, height - boardThickness / 2, 0]}>
        <boxGeometry args={[width, boardThickness, depth]} />
        <meshStandardMaterial color="#D5A66D" />
      </mesh>

      {/* Side panels */}
      {[-panelOffset, panelOffset].map((x) => (
        <mesh key={x} position={[x, panelHeight / 2, 0]}>
            <boxGeometry args={[boardThickness, panelHeight, depth]} />
            <meshStandardMaterial color="#D5A66D" />
        </mesh>
      ))}

      {/* Horizontal shelves */}
      {shelfPositions.map((y) => (
        <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[shelfWidth, boardThickness, depth]} />
            <meshStandardMaterial color="#D5A66D" />
        </mesh>
      ))}
    </group>
  )
}