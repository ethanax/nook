import { RoundedBox } from '@react-three/drei'

export default function FloorVent() {
    const width = 0.31
    const depth = 0.15
    const thickness = 0.006

    const border = 0.017

    const innerWidth = width - border * 2
    const innerDepth = depth - border * 2

    const slatCount = 20

    const frameColor = '#B5A38C'
    const grilleColor = '#A5947E'
    const interiorColor = '#453B32'

    return (
        <group>
            {/* Outer metal frame */}
            <RoundedBox
                args={[width, thickness, depth]}
                radius={0.002}
                smoothness={3}
                position={[0, thickness / 2, 0]}
            >
                <meshStandardMaterial
                    color={frameColor}
                    roughness={0.65}
                    metalness={0.2}
                />
            </RoundedBox>

            {/* Dark interior */}
            <mesh position={[0, thickness + 0.0005, 0]}>
                <boxGeometry args={[innerWidth, 0.001, innerDepth]} />
                <meshStandardMaterial
                    color={interiorColor}
                    roughness={0.9}
                />
            </mesh>

            {/* Grille slats */}
            {Array.from({ length: slatCount }, (_, index) => {
                const spacing = innerWidth / slatCount

                const x =
                    -innerWidth / 2 +
                    spacing * index +
                    spacing / 2

                return (
                    <mesh
                        key={index}
                        position={[x, 0.009, 0]}
                    >
                        <boxGeometry
                            args={[0.003, 0.004, innerDepth]}
                        />
                        <meshStandardMaterial
                            color={grilleColor}
                            roughness={0.55}
                            metalness={0.25}
                        />
                    </mesh>
                )
            })}

            {/* Grille support bars */}
            {[-1, 1].map((side) => (
                <mesh
                    key={`support-${side}`}
                    position={[0, 0.008, side * innerDepth / 4]}
                >
                    <boxGeometry args={[innerWidth, 0.002, 0.005]} />
                    <meshStandardMaterial
                        color="#796A58"
                        metalness={0.2}
                        roughness={0.7}
                    />
                </mesh>
            ))}
        </group>
    )
}