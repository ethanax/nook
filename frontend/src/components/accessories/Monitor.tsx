import { RoundedBox } from '@react-three/drei'
import { MONITOR } from '../../constants/dimensions'

export default function Monitor() {
  const screenY =
    MONITOR.baseHeight +
    MONITOR.standHeight +
    MONITOR.height / 2

  return (
    <group>
      {/* Stand base */}
      <RoundedBox
        args={[
          MONITOR.baseWidth,
          MONITOR.baseHeight,
          MONITOR.baseDepth,
        ]}
        position={[0, MONITOR.baseHeight / 2, 0]}
        radius={0.006}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#343438"
          roughness={0.7}
        />
      </RoundedBox>

      {/* Stand neck */}
      <RoundedBox
        args={[0.045, MONITOR.standHeight, 0.035]}
        position={[
          0,
          MONITOR.baseHeight + MONITOR.standHeight / 2,
          0,
        ]}
        radius={0.005}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#303034" />
      </RoundedBox>

      {/* Monitor frame */}
      <RoundedBox
        args={[
          MONITOR.width,
          MONITOR.height,
          MONITOR.depth,
        ]}
        position={[0, screenY, 0]}
        radius={0.008}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#252529"
          roughness={0.65}
        />
      </RoundedBox>

      {/* Display */}
      <RoundedBox
        args={[
          MONITOR.width - 0.025,
          MONITOR.height - 0.03,
          0.004,
        ]}
        position={[
          0,
          screenY + 0.003,
          MONITOR.depth / 2 + 0.002,
        ]}
        radius={0.0015}
        smoothness={4}
        receiveShadow
      >
        <meshStandardMaterial
          color="#35434D"
          roughness={0.35}
          metalness={0.05}
        />
      </RoundedBox>

      {/* Webcam */}
      <RoundedBox
        args={[0.055, 0.022, 0.025]}
        position={[
          0,
          screenY + MONITOR.height / 2 + 0.011,
          0,
        ]}
        radius={0.005}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#202024" />
      </RoundedBox>

      {/* Webcam lens */}
      <mesh
        position={[
          0,
          screenY + MONITOR.height / 2 + 0.011,
          0.013,
        ]}
      >
        <cylinderGeometry args={[0.006, 0.006, 0.003, 16]} />
        <meshStandardMaterial color="#101820" />
      </mesh>
    </group>
  )
}