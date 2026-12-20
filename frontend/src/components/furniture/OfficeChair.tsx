import { RoundedBox } from '@react-three/drei'
import { OFFICE_CHAIR } from '../../constants/dimensions'
import { MathUtils } from 'three'

export default function OfficeChair() {
    const { width, height, depth } = OFFICE_CHAIR

    const seatWidth = width - 0.08
    const seatDepth = depth - 0.1
    const seatThickness = 0.09
    const seatHeight = 0.48

    const backrestWidth = seatWidth - 0.04
    const backrestHeight = height - seatHeight
    const backrestThickness = 0.08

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

            {/* Backrest */}
            <RoundedBox
                args={[backrestWidth, backrestHeight, backrestThickness]}
                position={[
                    0,
                    seatHeight + backrestHeight / 2 - 0.02,
                    seatDepth / 2 - backrestThickness / 2,
                ]}
                rotation={[MathUtils.degToRad(8), 0, 0]}
                radius={0.035}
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