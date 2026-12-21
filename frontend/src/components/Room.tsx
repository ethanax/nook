import {
  ROOM,
  DESK_WINDOW,
  BACK_WINDOW,
} from '../constants/dimensions'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh, Group } from 'three'
import Door from './Door'
import WindowFrame from './architecture/WindowFrame'
import Blinds from './architecture/Blinds'
import Curtains from './architecture/Curtains'
import MainWindowDetails from './architecture/MainWindowDetails'

export default function Room() {
  const { width, depth, height, thickness } = ROOM
  const backWall = useRef<Group>(null)
  const frontWall = useRef<Group>(null)
  const leftWall = useRef<Group>(null)
  const rightWall = useRef<Mesh>(null)

  useFrame(({ camera }) => {
    const { x, z } = camera.position

    if (backWall.current) {
      backWall.current.visible = z >= -depth / 2
    }

    if (frontWall.current) {
      frontWall.current.visible = z <= depth / 2
    }

    if (leftWall.current) {
      leftWall.current.visible = x >= -width / 2
    }

    if (rightWall.current) {
      rightWall.current.visible = x <= width / 2
    }
  })

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -thickness / 2, 0]}>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color="#D8C5AA" />
      </mesh>

      {/* Back wall */}
      <group
        ref={backWall}
        position={[0, 0, -depth / 2]}
      >
        <mesh position={[0, height / 2, -thickness / 2]}>
          <boxGeometry args={[width, height, thickness]} />
          <meshStandardMaterial color="#E8D6BF" />
        </mesh>

        {/* Back window */}
        <group
          position={[BACK_WINDOW.offset, BACK_WINDOW.bottom, 0]}
        >
          <WindowFrame
            width={BACK_WINDOW.width}
            height={BACK_WINDOW.height}
          />

          <MainWindowDetails />
        </group>

        {/* Curtains */}
        <group position={[BACK_WINDOW.offset, 0, 0]}>
          <Curtains />
        </group>
      </group>

      {/* Front wall */}
      <group
        ref={frontWall}
        position={[0, 0, depth / 2]}
      >
        {/* Wall */}
        <mesh position={[0, height / 2, thickness / 2]}>
          <boxGeometry args={[width, height, thickness]} />
          <meshStandardMaterial color="#E8D6BF" />
        </mesh>

        {/* Bedroom entrance */}
        <Door position={[1.55, 0, -0.025]} />

        {/* Closet entrance */}
        <Door position={[-1.45, 0, -0.025]} />
      </group>

      {/* Left wall */}
      <group
        ref={leftWall}
        position={[-width / 2, 0, 0]}
      >
        <mesh position={[-thickness / 2, height / 2, 0]}>
          <boxGeometry args={[thickness, height, depth]} />
          <meshStandardMaterial color="#E8D6BF" />
        </mesh>

        {/* Desk window */}
        <group
          position={[0, DESK_WINDOW.bottom, DESK_WINDOW.offset]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <WindowFrame
            width={DESK_WINDOW.width}
            height={DESK_WINDOW.height}
          />

          <Blinds
            width={DESK_WINDOW.width}
            height={DESK_WINDOW.height}
          />
        </group>
      </group>

      {/* Right wall */}
      <mesh
        ref={rightWall}
        position={[(width + thickness) / 2, height / 2, 0]}
      >
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color="#E8D6BF" />
      </mesh>
    </group>
  )
}