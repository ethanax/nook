import { RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'
import { OTTOMAN } from '../../constants/dimensions'
import SwivelBase from './SwivelBase'

export default function Ottoman() {
    const { width, height, depth } = OTTOMAN

    const leatherColor = '#743737'
    const darkLeatherColor = '#592929'

    const cushionThickness = 0.14
    const baseHeight = height - cushionThickness
    const baseRadius = 0.21

    return (
        <group>
            {/* Wooden swivel base */}
            <SwivelBase
                radius={baseRadius}
                height={baseHeight}
            />

            {/* Ottoman cushion assembly */}
            <group
                position={[
                    0,
                    baseHeight + cushionThickness / 2,
                    0,
                ]}
                rotation={[MathUtils.degToRad(-6), 0, 0]}
            >
                {/* Cushion foundation */}
                <RoundedBox
                    castShadow
                    receiveShadow
                    args={[width - 0.02, 0.08, depth - 0.02]}
                    position={[0, -0.035, 0]}
                    radius={0.035}
                    smoothness={4}
                    bevelSegments={3}
                >
                    <meshStandardMaterial
                        color={darkLeatherColor}
                        roughness={0.5}
                    />
                </RoundedBox>

                {/* Footrest cushion */}
                <RoundedBox
                    castShadow
                    receiveShadow
                    args={[width, cushionThickness, depth]}
                    radius={0.065}
                    smoothness={5}
                    bevelSegments={4}
                >
                    <meshStandardMaterial
                        color={leatherColor}
                        roughness={0.4}
                    />
                </RoundedBox>
            </group>
        </group>
    )
}