import { RoundedBox } from '@react-three/drei'

interface BedStairsProps {
    width: number
    height: number
    depth: number
    woodColor: string
}

export default function BedStairs({
    width,
    height,
    depth,
    woodColor,
}: BedStairsProps) {
    const stepCount = 4
    const stepHeight = height / stepCount
    const stepDepth = depth / stepCount

    const steps = Array.from(
        { length: stepCount },
        (_, index) => index
    )

    return (
        <group>
            {steps.map((index) => {
                const blockHeight = stepHeight * (index + 1)

                const z =
                    depth / 2 - stepDepth * (index + 0.5)

                return (
                    <group key={index} position={[0, 0, z]}>
                        {/* Stair body */}
                        <RoundedBox
                            args={[width, blockHeight, stepDepth]}
                            position={[0, blockHeight / 2, 0]}
                            radius={0.008}
                            smoothness={2}
                            bevelSegments={2}
                        >
                            <meshStandardMaterial
                                color={woodColor}
                                roughness={0.55}
                            />
                        </RoundedBox>
                        {/* Stair drawer front */}
                        <RoundedBox
                            args={[width - 0.04, stepHeight - 0.04, 0.018]}
                            position={[
                                0,
                                blockHeight - stepHeight / 2,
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
                                blockHeight - stepHeight / 2,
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