import { RoundedBox } from '@react-three/drei'
import { KEYBOARD } from '../../constants/dimensions'
import PianoStand from './PianoStand'
import PianoKeys from './PianoKeys'

export default function DigitalPiano() {
    const { width, height, depth } = KEYBOARD

    const housingColor = '#BFC1C3'
    const undersideColor = '#45474B'

    const housingHeight = 0.11
    const keyAllowance = 0.055

    const standHeight =
        height - housingHeight - keyAllowance

    const housingTop = standHeight + housingHeight

    const keysWidth = width * 0.72
    const keysDepth = depth * 0.58

    const keysZ = depth / 2 - keysDepth / 2 - 0.015

    const speakerWidth = (width - keysWidth) / 2 - 0.025
    const speakerDepth = depth - 0.055

    const speakerOffset =
        width / 2 - speakerWidth / 2 - 0.015

    const speakerColor = '#686A6D'

    const panelDepth = depth - keysDepth - 0.045
    const panelZ = -depth / 2 + panelDepth / 2 + 0.015

    const panelHeight = 0.025
    const panelTop = housingTop + panelHeight

    const buttonCount = 6
    const buttonSpacing = 0.036

    const buttonPositions = Array.from(
        { length: buttonCount },
        (_, index) => 0.115 + index * buttonSpacing
    )

    return (
        <group>
            {/* Keyboard housing */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[width, housingHeight, depth]}
                position={[
                    0,
                    standHeight + housingHeight / 2,
                    0,
                ]}
                radius={0.018}
                smoothness={3}
                bevelSegments={3}
            >
                <meshStandardMaterial
                    color={housingColor}
                    metalness={0.2}
                    roughness={0.45}
                />
            </RoundedBox>

            {/* Lower plastic casing */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[
                    width - 0.025,
                    0.035,
                    depth - 0.02,
                ]}
                position={[
                    0,
                    standHeight + 0.0125,
                    0,
                ]}
                radius={0.012}
                smoothness={3}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color={undersideColor}
                    roughness={0.65}
                />
            </RoundedBox>

            {/* Keyboard stand */}
            <PianoStand
                width={width}
                height={standHeight}
                depth={depth}
            />

            {/* Piano keys */}
            <group position={[0, housingTop, keysZ]}>
                <PianoKeys
                    width={keysWidth}
                    depth={keysDepth}
                />
            </group>

            {/* Speakers */}
            {[-speakerOffset, speakerOffset].map((x) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={x}
                    args={[
                        speakerWidth,
                        0.012,
                        speakerDepth,
                    ]}
                    position={[
                        x,
                        housingTop + 0.006,
                        0,
                    ]}
                    radius={0.005}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial
                        color={speakerColor}
                        roughness={0.85}
                    />
                </RoundedBox>
            ))}

            {/* Control panel */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[
                    keysWidth,
                    panelHeight,
                    panelDepth,
                ]}
                position={[
                    0,
                    housingTop + panelHeight / 2,
                    panelZ,
                ]}
                radius={0.008}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color="#AEB0B3"
                    metalness={0.2}
                    roughness={0.45}
                />
            </RoundedBox>

            {/* LCD display border */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[0.16, 0.012, 0.085]}
                position={[
                    0,
                    panelTop + 0.006,
                    panelZ,
                ]}
                radius={0.005}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color="#34383C"
                    roughness={0.4}
                />
            </RoundedBox>

            {/* LCD screen */}
            <mesh
                position={[
                    0,
                    panelTop + 0.013,
                    panelZ,
                ]}
            >
                <boxGeometry args={[0.135, 0.003, 0.06]} />
                <meshStandardMaterial
                    color="#91A9AA"
                    emissive="#526D72"
                    emissiveIntensity={0.25}
                    roughness={0.2}
                />
            </mesh>

            {/* Control buttons */}
            {[-1, 1].map((direction) => (
                <group key={direction}>
                    {buttonPositions.map((x) => (
                        <group
                            key={x}
                            position={[
                                direction * x,
                                panelTop,
                                panelZ,
                            ]}
                        >
                            {[-0.022, 0.022].map((z) => (
                                <RoundedBox
                                    castShadow
                                    receiveShadow
                                    key={z}
                                    args={[0.026, 0.012, 0.025]}
                                    position={[0, 0.006, z]}
                                    radius={0.004}
                                    smoothness={2}
                                    bevelSegments={2}
                                >
                                    <meshStandardMaterial
                                        color="#E1E2E3"
                                        roughness={0.55}
                                    />
                                </RoundedBox>
                            ))}
                        </group>
                    ))}
                </group>
            ))}

            {/* Volume and control knobs */}
            {[-0.37, 0.37].map((x) => (
                <mesh
                    key={x}
                    position={[
                        x,
                        panelTop + 0.013,
                        panelZ,
                    ]}
                >
                    <cylinderGeometry
                        args={[0.025, 0.028, 0.026, 32]}
                    />
                    <meshStandardMaterial
                        color="#393B3F"
                        roughness={0.4}
                    />
                </mesh>
            ))}

        </group>
    )
}
