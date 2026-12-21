import { RoundedBox } from '@react-three/drei'
import { OFFICE_CHAIR } from '../../constants/dimensions'
import { MathUtils } from 'three'
import CasterWheel from './CasterWheel'

export default function OfficeChair() {
    const { width, height, depth } = OFFICE_CHAIR

    const seatWidth = width - 0.08
    const seatDepth = depth - 0.1
    const seatThickness = 0.09
    const seatHeight = 0.48

    const plateWidth = seatWidth * 0.55
    const plateDepth = seatDepth * 0.55
    const plateThickness = 0.025

    const backrestWidth = seatWidth - 0.04
    const backrestHeight = height - seatHeight
    const backrestThickness = 0.08

    const baseHeight = 0.1
    const supportHeight = seatHeight - seatThickness - plateThickness - baseHeight

    const lowerCylinderHeight = supportHeight * 0.6
    const lowerCylinderRadius = 0.035

    const upperCylinderHeight = supportHeight * 0.4
    const upperCylinderRadius = 0.022

    const legCount = 5
    const legLength = 0.28
    const legWidth = 0.045
    const legThickness = 0.04

    const hubRadius = 0.05
    const hubHeight = 0.04
    const baseCenterY = baseHeight - hubHeight / 2

    const casterHeight = baseCenterY - legThickness / 2

    const legAngles = Array.from(
        { length: legCount },
        (_, index) => (index * Math.PI * 2) / legCount
    )

    return (
        <group>
            {/* Seat cushion */}
            <RoundedBox
                castShadow
                receiveShadow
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

            {/* Seat mounting plate */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[plateWidth, plateThickness, plateDepth]}
                position={[
                    0,
                    seatHeight - seatThickness - plateThickness / 2,
                    0,
                ]}
                radius={0.008}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color="#555558"
                    metalness={0.4}
                    roughness={0.6}
                />
            </RoundedBox>

            {/* Backrest */}
            <RoundedBox
                castShadow
                receiveShadow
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

            {/* Lower support cylinder */}
            <mesh castShadow receiveShadow position={[0, baseHeight + lowerCylinderHeight / 2, 0]}>
                <cylinderGeometry
                    args={[
                        lowerCylinderRadius,
                        lowerCylinderRadius,
                        lowerCylinderHeight,
                        32,
                    ]}
                />
                <meshStandardMaterial
                    color="#D8D8D2"
                    metalness={0.35}
                    roughness={0.5}
                />
            </mesh>

            {/* Upper support piston */}
            <mesh
                castShadow
                receiveShadow
                position={[
                    0,
                    baseHeight + lowerCylinderHeight + upperCylinderHeight / 2,
                    0,
                ]}
            >
                <cylinderGeometry
                    args={[
                        upperCylinderRadius,
                        upperCylinderRadius,
                        upperCylinderHeight,
                        32,
                    ]}
                />
                <meshStandardMaterial
                    color="#BFC3C7"
                    metalness={0.75}
                    roughness={0.3}
                />
            </mesh>

            {/* Central base hub */}
            <mesh castShadow receiveShadow position={[0, baseCenterY, 0]}>
                <cylinderGeometry
                    args={[hubRadius, hubRadius, hubHeight, 32]}
                />
                <meshStandardMaterial
                    color="#D8D8D2"
                    metalness={0.35}
                    roughness={0.5}
                />
            </mesh>

            {/* Chair base legs */}
            {legAngles.map((angle) => (
                <group
                    key={angle}
                    rotation={[0, angle, 0]}
                >
                    <RoundedBox
                        castShadow
                        receiveShadow
                        args={[legWidth, legThickness, legLength]}
                        position={[0, baseCenterY, legLength / 2]}
                        radius={0.012}
                        smoothness={3}
                        bevelSegments={3}
                    >
                        <meshStandardMaterial
                            color="#D8D8D2"
                            metalness={0.35}
                            roughness={0.5}
                        />
                    </RoundedBox>

                    {/* Caster wheel */}
                    <group position={[0, 0, legLength - 0.02]}>
                        <CasterWheel height={casterHeight} />
                    </group>
                </group>
            ))}
        </group>
    )
}
