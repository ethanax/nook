import { ROOM } from '../constants/dimensions'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh, Group } from 'three'
import Door from './Door'

export default function Room() {
  const { width, depth, height, thickness } = ROOM
  const backWall = useRef<Mesh>(null)
  const frontWall = useRef<Group>(null)
  const leftWall = useRef<Mesh>(null)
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
      <mesh 
        ref={backWall}
        position={[0, height / 2, -(depth + thickness) / 2]}
      >
        <boxGeometry args={[width, height, thickness]} />
        <meshStandardMaterial color="#E8D6BF" />
      </mesh>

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
      <mesh 
        ref={leftWall}
        position={[-(width + thickness) / 2, height / 2, 0]}
      >
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color="#E8D6BF" />
      </mesh>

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