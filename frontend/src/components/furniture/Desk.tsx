import { DESK } from '../../constants/dimensions'
import Drawer from './Drawer'

export default function Desk() {
  const { width, height, depth } = DESK

  const tabletopThickness = 0.05

  const cabinetWidth = 0.4
  const cabinetHeight = height - tabletopThickness
  const cabinetDepth = depth - 0.04
  const sideInset = 0.025
  const cabinetOffset = width / 2 - cabinetWidth / 2 - sideInset

  const drawerGap = 0.01
  const drawerWidth = cabinetWidth - drawerGap * 2

  const smallDrawerHeight = 0.17
  const largeDrawerHeight = cabinetHeight - smallDrawerHeight * 2 - drawerGap * 4

  const cabinets = [
    { id: 'left', x: -cabinetOffset },
    { id: 'right', x: cabinetOffset },
  ]

  const drawers = [
    {
        id: 'bottom',
        height: largeDrawerHeight,
        y: drawerGap + largeDrawerHeight / 2,
    },
    {
        id: 'middle',
        height: smallDrawerHeight,
        y: drawerGap * 2 + largeDrawerHeight + smallDrawerHeight / 2,
    },
    {
        id: 'top',
        height: smallDrawerHeight,
        y: cabinetHeight - drawerGap - smallDrawerHeight / 2,
    },
  ]

  return (
    <group>
      {/* Tabletop */}
      <mesh position={[0, height - tabletopThickness / 2, 0]}>
        <boxGeometry args={[width, tabletopThickness, depth]} />
        <meshStandardMaterial color="#A56338" />
      </mesh>

      {/* Cabinets */}
      {cabinets.map((cabinet) => (
        <group key={cabinet.id} position={[cabinet.x, 0, 0]}>
            {/* Cabinet body */}
            <mesh position={[0, cabinetHeight / 2, 0]}>
            <boxGeometry
                args={[cabinetWidth, cabinetHeight, cabinetDepth]}
            />
            <meshStandardMaterial color="#8B512D" />
            </mesh>

            {/* Drawer fronts */}
            {drawers.map((drawer) => (
            <Drawer
                key={drawer.id}
                width={drawerWidth}
                height={drawer.height}
                position={[0, drawer.y, cabinetDepth / 2]}
                hasLock={drawer.id === 'top'}
            />
            ))}
        </group>
      ))}
    </group>
  )
}