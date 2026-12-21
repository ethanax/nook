import { BOOKSHELF } from '../../constants/dimensions'
import { RoundedBox } from '@react-three/drei'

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
      {/* Top panel */}
      <RoundedBox
        args={[width, boardThickness, depth]}
        position={[0, height - boardThickness / 2, 0]}
        radius={0.005}
        smoothness={2}
        bevelSegments={2}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#D5A66D"
          roughness={0.55}
        />
      </RoundedBox>

      {/* Side panels */}
      {[-panelOffset, panelOffset].map((x) => (
        <RoundedBox
          key={x}
          args={[boardThickness, panelHeight, depth]}
          position={[x, panelHeight / 2, 0]}
          radius={0.004}
          smoothness={2}
          bevelSegments={2}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#D5A66D"
            roughness={0.55}
          />
        </RoundedBox>
      ))}

      {/* Horizontal shelves */}
      {shelfPositions.map((y) => (
        <RoundedBox
          key={y}
          args={[shelfWidth, boardThickness, depth]}
          position={[0, y, 0]}
          radius={0.003}
          smoothness={2}
          bevelSegments={2}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#D5A66D"
            roughness={0.55}
          />
        </RoundedBox>
      ))}
    </group>
  )
}