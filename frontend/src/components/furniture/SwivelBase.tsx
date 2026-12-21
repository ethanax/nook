interface SwivelBaseProps {
    radius: number
    height: number
}

export default function SwivelBase({
    radius,
    height,
}: SwivelBaseProps) {
    const woodColor = '#805033'
    const ringThickness = 0.025
    const supportRadius = 0.045

    return (
        <group>
            {/* Circular wooden ring */}
            <mesh
                castShadow
                receiveShadow
                position={[0, ringThickness, 0]}
                rotation={[Math.PI / 2, 0, 0]}
            >
                <torusGeometry
                    args={[
                        radius - ringThickness,
                        ringThickness,
                        12,
                        48,
                    ]}
                />
                <meshStandardMaterial
                    color={woodColor}
                    roughness={0.45}
                />
            </mesh>

            {/* Wooden cross supports */}
            {[0, Math.PI / 2].map((angle) => (
                <mesh
                    castShadow
                    receiveShadow
                    key={angle}
                    position={[0, ringThickness, 0]}
                    rotation={[0, angle, 0]}
                >
                    <boxGeometry
                        args={[
                            (radius - ringThickness) * 2,
                            0.035,
                            0.065,
                        ]}
                    />
                    <meshStandardMaterial
                        color={woodColor}
                        roughness={0.5}
                    />
                </mesh>
            ))}

            {/* Central support */}
            <mesh
                castShadow
                receiveShadow
                position={[
                    0,
                    (height + ringThickness) / 2,
                    0,
                ]}
            >
                <cylinderGeometry
                    args={[
                        supportRadius,
                        supportRadius * 1.5,
                        height - ringThickness,
                        32,
                    ]}
                />
                <meshStandardMaterial
                    color={woodColor}
                    roughness={0.45}
                />
            </mesh>
        </group>
    )
}