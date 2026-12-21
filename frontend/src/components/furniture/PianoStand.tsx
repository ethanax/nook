interface PianoStandProps {
    width: number
    height: number
    depth: number
}

export default function PianoStand({
    width,
    height,
    depth,
}: PianoStandProps) {
    const metalColor = '#242529'
    const rubberColor = '#151618'

    const barRadius = 0.016
    const footRadius = 0.02

    const standWidth = width * 0.58
    const footLength = depth * 0.95

    const barHeight = height - footRadius * 2

    const barLength = Math.hypot(
        standWidth,
        barHeight
    )

    const barAngle = Math.atan2(
        standWidth,
        barHeight
    )

    return (
        <group>
            {/* Crossing metal supports */}
            {[-1, 1].map((direction) => (
                <mesh
                    castShadow
                    receiveShadow
                    key={direction}
                    position={[
                        0,
                        height / 2,
                        direction * barRadius,
                    ]}
                    rotation={[
                        0,
                        0,
                        direction * barAngle,
                    ]}
                >
                    <cylinderGeometry
                        args={[
                            barRadius,
                            barRadius,
                            barLength,
                            24,
                        ]}
                    />
                    <meshStandardMaterial
                        color={metalColor}
                        metalness={0.45}
                        roughness={0.4}
                    />
                </mesh>
            ))}

            {/* Horizontal feet */}
            {[-standWidth / 2, standWidth / 2].map((x) => (
                <group
                    key={x}
                    position={[x, footRadius, 0]}
                >
                    <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
                        <cylinderGeometry
                            args={[
                                footRadius,
                                footRadius,
                                footLength,
                                24,
                            ]}
                        />
                        <meshStandardMaterial
                            color={metalColor}
                            metalness={0.4}
                            roughness={0.5}
                        />
                    </mesh>

                    {/* Rubber end caps */}
                    {[-1, 1].map((direction) => (
                        <mesh
                            castShadow
                            receiveShadow
                            key={direction}
                            position={[
                                0,
                                0,
                                direction * (footLength / 2 - 0.02),
                            ]}
                            rotation={[Math.PI / 2, 0, 0]}
                        >
                            <cylinderGeometry
                                args={[0.02, 0.02, 0.045, 24]}
                            />
                            <meshStandardMaterial
                                color={rubberColor}
                                roughness={0.9}
                            />
                        </mesh>
                    ))}
                </group>
            ))}

            {/* Upper keyboard supports */}
            {[-standWidth / 2, standWidth / 2].map((x) => (
                <mesh
                    castShadow
                    receiveShadow
                    key={x}
                    position={[
                        x,
                        height - footRadius,
                        0,
                    ]}
                    rotation={[Math.PI / 2, 0, 0]}
                >
                    <cylinderGeometry
                        args={[
                            footRadius,
                            footRadius,
                            depth * 0.85,
                            24,
                        ]}
                    />
                    <meshStandardMaterial
                        color={metalColor}
                        metalness={0.4}
                        roughness={0.5}
                    />
                </mesh>
            ))}

            {/* Central pivot */}
            <mesh
                castShadow
                receiveShadow
                position={[0, height / 2, 0]}
                rotation={[Math.PI / 2, 0, 0]}
            >
                <cylinderGeometry
                    args={[0.045, 0.045, 0.08, 32]}
                />
                <meshStandardMaterial
                    color={rubberColor}
                    roughness={0.6}
                />
            </mesh>

            {/* Pivot bolt */}
            <mesh
                castShadow
                receiveShadow
                position={[0, height / 2, 0.043]}
                rotation={[Math.PI / 2, 0, 0]}
            >
                <cylinderGeometry
                    args={[0.014, 0.014, 0.008, 24]}
                />
                <meshStandardMaterial
                    color="#797B80"
                    metalness={0.7}
                    roughness={0.35}
                />
            </mesh>
        </group>
    )
}