import { Shape } from 'three'
import { BACK_WINDOW } from '../../constants/dimensions'

export default function MainWindowDetails() {
    const { width, height } = BACK_WINDOW

    const trimColor = '#F5F1E8'

    const halfWidth = width / 2

    const dividerHeight = height * 0.77
    const centerHeight = dividerHeight / 2

    const thinBar = 0.014
    const thickBar = 0.045

    const archPeak = height - 0.04
    const archRise = 0.22
    const archEdge = archPeak - archRise

    const archShape = new Shape()

    archShape.moveTo(-halfWidth, height)

    archShape.lineTo(halfWidth, height)

    archShape.lineTo(halfWidth, archEdge)

    archShape.quadraticCurveTo(
        0,
        archPeak + archRise,
        -halfWidth,
        archEdge,
    )

    archShape.closePath()

    return (
        <group>
            {/* Upper transom divider */}
            <mesh position={[0, dividerHeight, 0.035]}>
                <boxGeometry args={[width, thickBar, 0.04]} />
                <meshStandardMaterial color={trimColor} />
            </mesh>

            {/* Central vertical divider */}
            <mesh position={[0, centerHeight, 0.035]}>
                <boxGeometry
                    args={[0.065, dividerHeight, 0.04]}
                />
                <meshStandardMaterial color={trimColor} />
            </mesh>

            {/* Middle horizontal divider */}
            <mesh position={[0, centerHeight, 0.03]}>
                <boxGeometry args={[width, thickBar, 0.035]} />
                <meshStandardMaterial color={trimColor} />
            </mesh>

            {/* Bottom window trim */}
            <mesh position={[0, 0.02, 0.035]}>
                <boxGeometry args={[width, 0.04, 0.04]} />
                <meshStandardMaterial color={trimColor} />
            </mesh>

            {/* Thin vertical window dividers */}
            {[-2, -1, 1, 2].map((index) => (
                <mesh
                    key={`vertical-${index}`}
                    position={[
                        (index * width) / 6,
                        centerHeight,
                        0.022,
                    ]}
                >
                    <boxGeometry
                        args={[thinBar, dividerHeight, 0.016]}
                    />
                    <meshStandardMaterial color={trimColor} />
                </mesh>
            ))}

            {/* Thin horizontal window dividers */}
            {[0.25, 0.75].map((ratio) => (
                <mesh
                    key={`horizontal-${ratio}`}
                    position={[0, dividerHeight * ratio, 0.024]}
                >
                    <boxGeometry args={[width, thinBar, 0.016]} />
                    <meshStandardMaterial color={trimColor} />
                </mesh>
            ))}

            {/* Curved upper window casing */}
            <mesh position={[0, 0, 0.012]}>
                <extrudeGeometry
                    args={[
                        archShape,
                        {
                            depth: 0.028,
                            bevelEnabled: false,
                            curveSegments: 48,
                        },
                    ]}
                />
                <meshStandardMaterial color={trimColor} />
            </mesh>

            {/* Arched transom dividers */}
            {[-2, -1, 0, 1, 2].map((index) => {
                const x = (index * width) / 6

                const curveHeight =
                    archPeak - archRise * (x / halfWidth) ** 2

                const barHeight = curveHeight - dividerHeight

                return (
                    <mesh
                        key={`arch-${index}`}
                        position={[
                            x,
                            dividerHeight + barHeight / 2,
                            0.022,
                        ]}
                    >
                        <boxGeometry
                            args={[thinBar, barHeight + 0.005, 0.016]}
                        />
                        <meshStandardMaterial color={trimColor} />
                    </mesh>
                )
            })}

            {/* Window latches */}
            {[-1, 1].map((side) => (
                <group
                    key={`latch-${side}`}
                    position={[
                        side * width / 4,
                        centerHeight + 0.028,
                        0.052,
                    ]}
                >
                    {/* Base */}
                    <mesh>
                        <boxGeometry args={[0.09, 0.012, 0.025]} />
                        <meshStandardMaterial color="#E6E1D8" />
                    </mesh>

                    {/* Handle */}
                    <mesh position={[0, 0.009, 0.004]}>
                        <boxGeometry args={[0.055, 0.012, 0.02]} />
                        <meshStandardMaterial color={trimColor} />
                    </mesh>
                </group>
            ))}
        </group>
    )
}