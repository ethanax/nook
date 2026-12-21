import { RoundedBox } from '@react-three/drei'

export default function LightSwitch() {
  const width = 0.075
  const height = 0.12
  const depth = 0.008

  return (
    <group>
      {/* Mounting plate */}
      <RoundedBox
        args={[width, height, depth]}
        position={[0, 0, depth / 2]}
        radius={0.003}
        smoothness={2}
      >
        <meshStandardMaterial
          color="#F5F1E8"
          roughness={0.55}
        />
      </RoundedBox>

      {/* Switch housing */}
      <mesh position={[0, 0, 0.009]}>
        <boxGeometry args={[0.022, 0.04, 0.004]} />
        <meshStandardMaterial color="#C8C4BA" />
      </mesh>

      {/* Toggle */}
      <RoundedBox
        args={[0.012, 0.025, 0.014]}
        position={[0, 0, 0.016]}
        rotation={[-0.3, 0, 0]}
        radius={0.002}
        smoothness={2}
      >
        <meshStandardMaterial color="#F9F6EF" />
      </RoundedBox>
    </group>
  )
}