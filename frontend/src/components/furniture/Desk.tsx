import { DESK } from '../../constants/dimensions'

export default function Desk() {
  const { width, height, depth } = DESK

  const tabletopThickness = 0.05

  const cabinetWidth = 0.4
  const cabinetHeight = height - tabletopThickness
  const cabinetDepth = depth - 0.04
  const sideInset = 0.025
  const cabinetOffset = width / 2 - cabinetWidth / 2 - sideInset

  return (
    <group>
      {/* Tabletop */}
      <mesh position={[0, height - tabletopThickness / 2, 0]}>
        <boxGeometry args={[width, tabletopThickness, depth]} />
        <meshStandardMaterial color="#A56338" />
      </mesh>

      {/* Left cabinet */}
      <mesh position={[-cabinetOffset, cabinetHeight / 2, 0]}>
        <boxGeometry
            args={[cabinetWidth, cabinetHeight, cabinetDepth]}
        />
        <meshStandardMaterial color="#8B512D" />
      </mesh>

      {/* Right cabinet */}
      <mesh position={[cabinetOffset, cabinetHeight / 2, 0]}>
        <boxGeometry
            args={[cabinetWidth, cabinetHeight, cabinetDepth]}
        />
        <meshStandardMaterial color="#8B512D" />
      </mesh>
    </group>
  )
}