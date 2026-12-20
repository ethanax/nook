import { RoundedBox } from '@react-three/drei'
import { KEYBOARD } from '../../constants/dimensions'
import PianoStand from './PianoStand'

export default function DigitalPiano() {
    const { width, height, depth } = KEYBOARD

    const housingColor = '#BFC1C3'
    const undersideColor = '#45474B'

    const housingHeight = 0.11
    const keyAllowance = 0.055

    const standHeight =
        height - housingHeight - keyAllowance

    const housingTop = standHeight + housingHeight

    return (
        <group>
            {/* Keyboard housing */}
            <RoundedBox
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
        </group>
    )
}