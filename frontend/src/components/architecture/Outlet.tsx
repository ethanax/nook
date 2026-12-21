import { RoundedBox } from '@react-three/drei'

export default function Outlet() {
  const plateColor = '#F5F1E8'
  const socketColor = '#E5E1D8'
  const holeColor = '#45413C'

  return (
    <group>
      {/* Mounting plate */}
      <RoundedBox
        args={[0.075, 0.12, 0.008]}
        position={[0, 0, 0.004]}
        radius={0.003}
        smoothness={2}
      >
        <meshStandardMaterial
          color={plateColor}
          roughness={0.6}
        />
      </RoundedBox>

      {/* Upper and lower sockets */}
      {[-0.027, 0.027].map((y) => (
        <group key={y} position={[0, y, 0.008]}>
          {/* Socket face */}
          <RoundedBox
            args={[0.038, 0.042, 0.006]}
            position={[0, 0, 0.003]}
            radius={0.002}
            smoothness={2}
          >
            <meshStandardMaterial color={socketColor} />
          </RoundedBox>

          {/* Plug slots */}
          {[-0.008, 0.008].map((x) => (
            <mesh key={x} position={[x, 0.005, 0.0065]}>
              <boxGeometry args={[0.003, 0.011, 0.001]} />
              <meshStandardMaterial color={holeColor} />
            </mesh>
          ))}

          {/* Ground opening */}
          <mesh position={[0, -0.009, 0.0066]}>
            <circleGeometry args={[0.0035, 12]} />
            <meshStandardMaterial color={holeColor} />
          </mesh>
        </group>
      ))}
    </group>
  )
}