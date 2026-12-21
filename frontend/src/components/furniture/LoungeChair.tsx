import { RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'
import { LOUNGE_CHAIR } from '../../constants/dimensions'
import SwivelBase from './SwivelBase'

export default function LoungeChair() {
    const { width, height, depth } = LOUNGE_CHAIR

    const leatherColor = '#743737'
    const darkLeatherColor = '#592929'

    const baseRadius = 0.32
    const baseHeight = 0.22

    const seatWidth = width - 0.18
    const seatDepth = depth - 0.16
    const seatThickness = 0.18

    const seatZ = 0.06
    const seatTop = baseHeight + seatThickness

    const backrestWidth = width - 0.16
    const backrestHeight = height - seatTop + 0.06
    const backrestThickness = 0.16

    const backrestAngle = MathUtils.degToRad(-12)
    const backrestZ = seatZ - seatDepth / 2 + 0.06
    const backrestY = seatTop - 0.06

    const cushionCount = 3
    const cushionGap = 0.008

    const cushionHeight =
        (backrestHeight - cushionGap * (cushionCount - 1))
        / cushionCount

    const cushionPositions = Array.from(
        { length: cushionCount },
        (_, index) =>
            cushionHeight / 2 +
            index * (cushionHeight + cushionGap)
    )

    const armWidth = 0.15
    const armDepth = seatDepth * 0.85
    const armHeight = 0.31

    const armOffset = width / 2 - armWidth / 2
    const armZ = seatZ + 0.015

    return (
        <group>
            {/* Wooden swivel base */}
            <SwivelBase
                radius={baseRadius}
                height={baseHeight}
            />

            {/* Seat foundation */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[
                    seatWidth + 0.04,
                    0.09,
                    seatDepth,
                ]}
                position={[
                    0,
                    baseHeight + 0.045,
                    seatZ,
                ]}
                radius={0.04}
                smoothness={4}
                bevelSegments={3}
            >
                <meshStandardMaterial
                    color={darkLeatherColor}
                    roughness={0.55}
                />
            </RoundedBox>

            {/* Seat cushion */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[
                    seatWidth,
                    seatThickness,
                    seatDepth,
                ]}
                position={[
                    0,
                    baseHeight + seatThickness / 2,
                    seatZ + 0.015,
                ]}
                radius={0.085}
                smoothness={5}
                bevelSegments={4}
            >
                <meshStandardMaterial
                    color={leatherColor}
                    roughness={0.4}
                />
            </RoundedBox>

            {/* Reclining backrest */}
            <group
                position={[0, backrestY, backrestZ]}
                rotation={[backrestAngle, 0, 0]}
            >
                {/* Backrest foundation */}
                <RoundedBox
                    castShadow
                    receiveShadow
                    args={[
                        backrestWidth,
                        backrestHeight,
                        backrestThickness,
                    ]}
                    position={[
                        0,
                        backrestHeight / 2,
                        0,
                    ]}
                    radius={0.075}
                    smoothness={5}
                    bevelSegments={4}
                >
                    <meshStandardMaterial
                        color={darkLeatherColor}
                        roughness={0.5}
                    />
                </RoundedBox>

                {/* Individual padded sections */}
                {cushionPositions.map((y) => (
                    <RoundedBox
                        castShadow
                        receiveShadow
                        key={y}
                        args={[
                            backrestWidth - 0.035,
                            cushionHeight,
                            0.14,
                        ]}
                        position={[
                            0,
                            y,
                            backrestThickness / 2,
                        ]}
                        radius={0.065}
                        smoothness={5}
                        bevelSegments={4}
                    >
                        <meshStandardMaterial
                            color={leatherColor}
                            roughness={0.4}
                        />
                    </RoundedBox>
                ))}
            </group>

            {/* Armrests */}
            {[-armOffset, armOffset].map((x) => (
                <group
                    key={x}
                    position={[x, baseHeight, armZ]}
                >
                    {/* Upholstered side support */}
                    <RoundedBox
                        castShadow
                        receiveShadow
                        args={[
                            armWidth,
                            armHeight,
                            armDepth,
                        ]}
                        position={[
                            0,
                            armHeight / 2,
                            0,
                        ]}
                        radius={0.065}
                        smoothness={4}
                        bevelSegments={4}
                    >
                        <meshStandardMaterial
                            color={darkLeatherColor}
                            roughness={0.5}
                        />
                    </RoundedBox>

                    {/* Upper arm cushion */}
                    <RoundedBox
                        castShadow
                        receiveShadow
                        args={[
                            armWidth + 0.025,
                            0.13,
                            armDepth + 0.04,
                        ]}
                        position={[
                            0,
                            armHeight,
                            0,
                        ]}
                        radius={0.06}
                        smoothness={5}
                        bevelSegments={4}
                    >
                        <meshStandardMaterial
                            color={leatherColor}
                            roughness={0.4}
                        />
                    </RoundedBox>
                </group>
            ))}

        </group>


    )
}