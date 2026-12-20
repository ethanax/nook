import { RoundedBox } from '@react-three/drei'

interface BedStairsProps {
    stepCount: number
    panelHeight: number
    width: number
    height: number
    depth: number
    woodColor: string
}

export default function BedStairs({
    stepCount,
    panelHeight,
    width,
    height,
    depth,
    woodColor,
}: BedStairsProps) {
    const stepHeight = height / stepCount
    const stepDepth = depth / stepCount
    const sideThickness = 0.035
    const treadThickness = 0.032
    const stairWidth = width - sideThickness
    const capHeight = 0.065
    const sections = [
        { z: depth / 4, top: panelHeight / 2, rows: 3 },
        { z: -depth / 4, top: panelHeight, rows: 6 },
    ]

    const steps = Array.from(
        { length: stepCount },
        (_, index) => index
    )

    return (
        <group>
            {/* Outer stair wall rises in two sections, with a cap on each. */}
            <group position={[(width - sideThickness) / 2, 0, 0]}>
                {sections.map(({ z, top, rows }) => {
                    const boardHeight = (top - capHeight) / rows
                    return (
                        <group key={z} position={[0, 0, z]}>
                            {Array.from({ length: rows }, (_, row) => (
                                <RoundedBox
                                    key={row}
                                    args={[sideThickness, boardHeight, depth / 2]}
                                    position={[0, (row + 0.5) * boardHeight, 0]}
                                    radius={0.005}
                                    smoothness={2}
                                    bevelSegments={2}
                                >
                                    <meshStandardMaterial color={woodColor} roughness={0.55} />
                                </RoundedBox>
                            ))}
                            <RoundedBox
                                args={[sideThickness + 0.012, capHeight, depth / 2]}
                                position={[-0.006, top - capHeight / 2, 0]}
                                radius={0.007}
                                smoothness={2}
                                bevelSegments={2}
                            >
                                <meshStandardMaterial color={woodColor} roughness={0.55} />
                            </RoundedBox>
                        </group>
                    )
                })}
            </group>

            {steps.map((index) => {
                const blockHeight = stepHeight * (index + 1)
                const bodyHeight = blockHeight - treadThickness

                const z =
                    depth / 2 - stepDepth * (index + 0.5)

                return (
                    <group key={index} position={[-sideThickness / 2, 0, z]}>
                        {/* Stair body */}
                        <RoundedBox
                            args={[stairWidth, bodyHeight, stepDepth]}
                            position={[0, bodyHeight / 2, 0]}
                            radius={0.008}
                            smoothness={2}
                            bevelSegments={2}
                        >
                            <meshStandardMaterial
                                color={woodColor}
                                roughness={0.55}
                            />
                        </RoundedBox>
                        {/* Tread overhang above the drawer */}
                        <RoundedBox
                            args={[stairWidth, treadThickness, stepDepth + 0.028]}
                            position={[0, blockHeight - treadThickness / 2, 0.014]}
                            radius={0.007}
                            smoothness={2}
                            bevelSegments={2}
                        >
                            <meshStandardMaterial color="#D68D4E" roughness={0.55} />
                        </RoundedBox>
                        {/* Stair drawer front */}
                        <RoundedBox
                            args={[stairWidth - 0.04, stepHeight - treadThickness - 0.04, 0.018]}
                            position={[
                                0,
                                blockHeight - (stepHeight + treadThickness) / 2,
                                stepDepth / 2 + 0.009,
                            ]}
                            radius={0.006}
                            smoothness={2}
                            bevelSegments={2}
                        >
                            <meshStandardMaterial
                                color="#B96C31"
                                roughness={0.55}
                            />
                        </RoundedBox>

                        {/* Recessed handle detail */}
                        <RoundedBox
                            args={[0.14, 0.035, 0.006]}
                            position={[
                                0,
                                blockHeight - (stepHeight + treadThickness) / 2,
                                stepDepth / 2 + 0.021,
                            ]}
                            radius={0.003}
                            smoothness={3}
                            bevelSegments={2}
                        >
                            <meshStandardMaterial
                                color="#75401F"
                                roughness={0.8}
                            />
                        </RoundedBox>
                    </group>
                )
            })}
        </group>
    )
}
