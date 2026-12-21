type CasterWheelProps = {
    height: number
}

export default function CasterWheel({ height }: CasterWheelProps) {
    const wheelRadius = 0.025
    const wheelWidth = 0.012
    const wheelGap = 0.012
    const wheelOffset = (wheelWidth + wheelGap) / 2

    const bracketHeight = height - wheelRadius
    const bracketWidth = 0.012
    const bracketDepth = 0.018

    return (
        <group>
            {/* Rubber wheels */}
            {[-wheelOffset, wheelOffset].map((x) => (
                <mesh
                    castShadow
                    receiveShadow
                    key={x}
                    position={[x, wheelRadius, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                >
                    <cylinderGeometry
                        args={[wheelRadius, wheelRadius, wheelWidth, 32]}
                    />
                    <meshStandardMaterial
                        color="#303034"
                        roughness={0.85}
                    />
                </mesh>
            ))}

            {/* Mounting bracket */}
            <mesh
                castShadow
                receiveShadow
                position={[0, wheelRadius + bracketHeight / 2, 0]}
            >
                <boxGeometry
                    args={[bracketWidth, bracketHeight, bracketDepth]}
                />
                <meshStandardMaterial
                    color="#88888A"
                    metalness={0.5}
                    roughness={0.4}
                />
            </mesh>

            {/* Wheel axle */}
            <mesh
                castShadow
                receiveShadow
                position={[0, wheelRadius, 0]}
                rotation={[0, 0, Math.PI / 2]}
            >
                <cylinderGeometry
                    args={[0.007, 0.007, 0.038, 24]}
                />
                <meshStandardMaterial
                    color="#A6A6A6"
                    metalness={0.65}
                    roughness={0.35}
                />
            </mesh>
        </group>
    )
}
