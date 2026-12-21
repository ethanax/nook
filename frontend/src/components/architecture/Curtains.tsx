import { useMemo } from 'react'
import { DoubleSide, PlaneGeometry } from 'three'
import { CURTAINS } from '../../constants/dimensions'

function CurtainPanel({ width }: { width: number }) {
    const { height } = CURTAINS

    const geometry = useMemo(() => {
        const plane = new PlaneGeometry(width, height, 120, 16)
        const positions = plane.attributes.position

        const folds = 9
        const amplitude = 0.035

        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i)
            const y = positions.getY(i)

            const horizontalProgress = (x + width / 2) / width
            const verticalProgress = (height / 2 - y) / height

            const wave = Math.sin(
                horizontalProgress * Math.PI * 2 * folds
            )

            positions.setZ(
                i,
                wave * amplitude * (1 + verticalProgress * 0.25)
            )
        }

        plane.computeVertexNormals()

        return plane
    }, [width, height])

    return (
        <mesh geometry={geometry}>
            <meshStandardMaterial
                color="#CBB99F"
                roughness={0.95}
                side={DoubleSide}
            />
        </mesh>
    )
}

export default function Curtains() {
    const { width, height, rodHeight, rodLength } = CURTAINS

    const opening = 1.3
    const panelWidth = (width - opening) / 2
    const panelOffset = (panelWidth + opening) / 2
    const rodColor = '#79624B'

    return (
        <group>
            {/* Curtain rod */}
            <mesh
                position={[0, rodHeight, 0.105]}
                rotation={[0, 0, Math.PI / 2]}
            >
                <cylinderGeometry args={[0.015, 0.015, rodLength, 20]} />
                <meshStandardMaterial
                    color={rodColor}
                    metalness={0.45}
                    roughness={0.4}
                />
            </mesh>

            {/* Rod end caps */}
            {[-1, 1].map((side) => (
                <mesh
                    key={side}
                    position={[
                        side * rodLength / 2,
                        rodHeight,
                        0.105,
                    ]}
                >
                    <sphereGeometry args={[0.035, 16, 16]} />
                    <meshStandardMaterial
                        color={rodColor}
                        metalness={0.45}
                        roughness={0.4}
                    />
                </mesh>
            ))}

            {/* Curtain panels */}
            {[-1, 1].map((side) => (
                <group
                    key={side}
                    position={[
                        side * panelOffset,
                        rodHeight - height / 2,
                        0.145,
                    ]}
                >
                    <CurtainPanel width={panelWidth} />
                </group>
            ))}
        </group>
    )
}