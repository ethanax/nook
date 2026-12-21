import { RoundedBox } from '@react-three/drei'
import { MIRROR } from '../../constants/dimensions'

export default function FloorMirror() {
    const { width, height, depth } = MIRROR

    const frameThickness = 0.025
    const glassThickness = 0.008
    const glassInset = 0.006

    const frameColor = '#292628'

    return (
        <group>
            {/* Vertical frame panels */}
            {[-1, 1].map((side) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={side}
                    args={[frameThickness, height, depth]}
                    position={[
                        side * (width / 2 - frameThickness / 2),
                        height / 2,
                        0,
                    ]}
                    radius={0.004}
                    smoothness={2}
                >
                    <meshStandardMaterial
                        color={frameColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Horizontal frame panels */}
            {[frameThickness / 2, height - frameThickness / 2].map((y) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={y}
                    args={[
                        width - frameThickness * 2,
                        frameThickness,
                        depth,
                    ]}
                    position={[0, y, 0]}
                    radius={0.004}
                    smoothness={2}
                >
                    <meshStandardMaterial
                        color={frameColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Mirror glass */}
            <mesh
                castShadow
                receiveShadow
                position={[
                    0,
                    height / 2,
                    depth / 2 - glassThickness / 2 - glassInset,
                ]}
            >
                <boxGeometry
                    args={[
                        width - frameThickness * 2,
                        height - frameThickness * 2,
                        glassThickness,
                    ]}
                />
                <meshStandardMaterial
                    color="#B8CDD5"
                    metalness={0.25}
                    roughness={0.12}
                />
            </mesh>

            {/* Backing panel */}
            <mesh castShadow receiveShadow position={[0, height / 2, -depth / 2 + 0.005]}>
                <boxGeometry
                    args={[
                        width - frameThickness * 2,
                        height - frameThickness * 2,
                        0.01,
                    ]}
                />
                <meshStandardMaterial
                    color="#302C2A"
                    roughness={0.8}
                />
            </mesh>

            
        </group>
    )
}