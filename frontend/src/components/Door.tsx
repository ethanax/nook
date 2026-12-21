import { RoundedBox } from '@react-three/drei'
import { DOOR } from '../constants/dimensions'

interface DoorProps {
  position: [number, number, number]
}

export default function Door({ position }: DoorProps) {
  const {
    width,
    height,
    thickness,
    trimWidth,
    trimDepth,
  } = DOOR

  const trimColor = '#F5F1E8'

  const panelWidth = width - 0.22
  const borderWidth = 0.025

  const panels = [
    {
      height: 0.72,
      y: 0.49,
    },
    {
      height: 0.82,
      y: 1.5,
    },
  ]

  return (
    <group position={position}>
      {/* Door */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, thickness]} />
        <meshStandardMaterial color="#F4F0E8" />
      </mesh>

      {/* Vertical door trim */}
      {[-1, 1].map((side) => (
        <RoundedBox
          key={side}
          args={[trimWidth, height, trimDepth]}
          position={[
            side * (width / 2 + trimWidth / 2),
            height / 2,
            0,
          ]}
          radius={0.003}
          smoothness={2}
        >
          <meshStandardMaterial
            color={trimColor}
            roughness={0.6}
          />
        </RoundedBox>
      ))}

      {/* Door header */}
      <RoundedBox
        args={[width + trimWidth * 2, 0.14, trimDepth]}
        position={[0, height + 0.07, 0]}
        radius={0.003}
        smoothness={2}
      >
        <meshStandardMaterial
          color={trimColor}
          roughness={0.6}
        />
      </RoundedBox>

      {/* Decorative header lip */}
      <RoundedBox
        args={[width + trimWidth * 2 + 0.03, 0.018, 0.065]}
        position={[0, height + 0.009, -0.006]}
        radius={0.003}
        smoothness={2}
      >
        <meshStandardMaterial
          color={trimColor}
          roughness={0.6}
        />
      </RoundedBox>

      {/* Door panels */}
      {panels.map((panel) => (
        <group
          key={panel.y}
          position={[0, panel.y, -thickness / 2 - 0.004]}
        >
          {/* Vertical panel borders */}
          {[-1, 1].map((side) => (
            <RoundedBox
              key={side}
              args={[borderWidth, panel.height, 0.008]}
              position={[
                side * (panelWidth / 2 - borderWidth / 2),
                0,
                0,
              ]}
              radius={0.002}
              smoothness={2}
            >
              <meshStandardMaterial color="#E8E4DB" />
            </RoundedBox>
          ))}

          {/* Horizontal panel borders */}
          {[-1, 1].map((side) => (
            <RoundedBox
              key={side}
              args={[
                panelWidth - borderWidth * 2,
                borderWidth,
                0.008,
              ]}
              position={[
                0,
                side * (panel.height / 2 - borderWidth / 2),
                0,
              ]}
              radius={0.002}
              smoothness={2}
            >
              <meshStandardMaterial color="#E8E4DB" />
            </RoundedBox>
          ))}
        </group>
      ))}

      {/* Door handle */}
      <mesh position={[width / 2 - 0.08, 1, -0.05]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          color="#B5A58A"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  )
}
