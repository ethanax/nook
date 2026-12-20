import { RoundedBox } from '@react-three/drei'
import { OFFICE_CHAIR } from '../../constants/dimensions'

export default function OfficeChair() {
  const { width, depth } = OFFICE_CHAIR

  const seatWidth = width - 0.08
  const seatDepth = depth - 0.1
  const seatThickness = 0.09
  const seatHeight = 0.48

  return (
    <group>
    {/* Seat cushion */}
    <RoundedBox
        args={[seatWidth, seatThickness, seatDepth]}
        position={[0, seatHeight - seatThickness / 2, 0]}
        radius={0.04}
        smoothness={4}
        bevelSegments={4}
    >
        <meshStandardMaterial
            color="#A4AD83"
            roughness={0.9}
        />
    </RoundedBox>
    </group>
  )
}