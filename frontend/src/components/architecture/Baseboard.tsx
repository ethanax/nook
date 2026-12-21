import { RoundedBox } from '@react-three/drei'
import { BASEBOARD } from '../../constants/dimensions'

type BaseboardProps = {
  length: number
}

export default function Baseboard({ length }: BaseboardProps) {
  const { height, depth, color } = BASEBOARD

  return (
    <group>
      {/* Main board */}
      <RoundedBox
        args={[length, height, depth]}
        position={[0, height / 2, depth / 2]}
        radius={0.002}
        smoothness={2}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.65}
        />
      </RoundedBox>

      {/* Decorative upper edge */}
      <RoundedBox
        args={[length, 0.018, depth + 0.006]}
        position={[0, height - 0.009, (depth + 0.006) / 2]}
        radius={0.003}
        smoothness={2}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.65}
        />
      </RoundedBox>
    </group>
  )
}