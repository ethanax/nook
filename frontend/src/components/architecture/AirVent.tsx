import { RoundedBox } from '@react-three/drei'

export default function AirVent() {
    const width = 0.48
    const height = 0.28
    const depth = 0.018

    const frameThickness = 0.018
    const innerWidth = width - frameThickness * 2
    const innerHeight = height - frameThickness * 2

    const slatCount = 16
    const slatSpacing = innerHeight / slatCount

    const frameColor = '#F5F1E8'

    return (
        <group>
            {/* Outer frame */}
            <RoundedBox
                args={[width, height, depth]}
                position={[0, 0, depth / 2]}
                radius={0.004}
                smoothness={2}
            >
                <meshStandardMaterial color={frameColor} />
            </RoundedBox>

            {/* Vent interior */}
            <mesh position={[0, 0, depth + 0.001]}>
                <boxGeometry args={[innerWidth, innerHeight, 0.002]} />
                <meshStandardMaterial
                    color="#696660"
                    roughness={0.9}
                />
            </mesh>

            {/* Horizontal slats */}
            {Array.from({ length: slatCount }, (_, i) => (
                <mesh
                    key={i}
                    position={[
                        0,
                        -innerHeight / 2 + slatSpacing * (i + 0.5),
                        depth + 0.008,
                    ]}
                    rotation={[0.3, 0, 0]}
                >
                    <boxGeometry
                        args={[innerWidth, slatSpacing * 0.65, 0.008]}
                    />
                    <meshStandardMaterial
                        color="#E8E5DC"
                        roughness={0.6}
                    />
                </mesh>
            ))}

            {/* Center divider */}
            <mesh position={[0, 0, depth + 0.014]}>
                <boxGeometry args={[0.012, innerHeight, 0.008]} />
                <meshStandardMaterial color={frameColor} />
            </mesh>
        </group>
    )
}