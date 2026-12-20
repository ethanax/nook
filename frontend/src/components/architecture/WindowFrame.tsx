import { RoundedBox } from '@react-three/drei'

type WindowFrameProps = {
    width: number
    height: number
}

export default function WindowFrame({
    width,
    height,
}: WindowFrameProps) {
    const trimWidth = 0.065
    const trimDepth = 0.035
    const trimColor = '#F5F1E8'

    return (
        <group>
            {/* Window surface */}
            <mesh position={[0, height / 2, 0.006]}>
                <boxGeometry args={[width, height, 0.01]} />
                <meshStandardMaterial
                    color="#C5DFED"
                    emissive="#B5D8F0"
                    emissiveIntensity={0.3}
                    roughness={0.2}
                    metalness={0.05}
                />
            </mesh>

            {/* Vertical trim */}
            {[-1, 1].map((side) => (
                <RoundedBox
                    key={side}
                    args={[trimWidth, height, trimDepth]}
                    position={[
                        side * (width / 2 + trimWidth / 2),
                        height / 2,
                        trimDepth / 2,
                    ]}
                    radius={0.003}
                    smoothness={2}
                >
                    <meshStandardMaterial color={trimColor} />
                </RoundedBox>
            ))}

            {/* Upper trim */}
            <RoundedBox
                args={[width + trimWidth * 2, 0.12, trimDepth]}
                position={[0, height + 0.06, trimDepth / 2]}
                radius={0.003}
                smoothness={2}
            >
                <meshStandardMaterial color={trimColor} />
            </RoundedBox>

            {/* Windowsill */}
            <RoundedBox
                args={[width + trimWidth * 2 + 0.06, 0.04, 0.09]}
                position={[0, -0.02, 0.045]}
                radius={0.005}
                smoothness={2}
            >
                <meshStandardMaterial color={trimColor} />
            </RoundedBox>
        </group>
    )
}