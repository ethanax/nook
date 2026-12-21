import {
  ROOM,
  DESK_WINDOW,
  BACK_WINDOW,
  BASEBOARD,
  DOOR,
} from '../constants/dimensions'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import Door from './Door'
import WindowFrame from './architecture/WindowFrame'
import Blinds from './architecture/Blinds'
import Curtains from './architecture/Curtains'
import Baseboard from './architecture/Baseboard'
import LightSwitch from './architecture/LightSwitch'
import Outlet from './architecture/Outlet'
import AirVent from './architecture/AirVent'
import FloorVent from './architecture/FloorVent'
import MainWindowDetails from './architecture/MainWindowDetails'

import { useLayoutEffect } from 'react'
import { useTexture } from '@react-three/drei'
import { RepeatWrapping, SRGBColorSpace } from 'three'

export default function Room() {
  const { width, depth, height, thickness } = ROOM
  const backWall = useRef<Group>(null)
  const frontWall = useRef<Group>(null)
  const leftWall = useRef<Group>(null)
  const rightWall = useRef<Group>(null)

  const carpetTexture = useTexture('/textures/carpet.jpg')

  useLayoutEffect(() => {
    carpetTexture.wrapS = RepeatWrapping
    carpetTexture.wrapT = RepeatWrapping
    carpetTexture.repeat.set(width * 1.5, depth * 1.5)
    carpetTexture.colorSpace = SRGBColorSpace
    carpetTexture.anisotropy = 8
    carpetTexture.needsUpdate = true
  }, [carpetTexture, width, depth])

  const doorHalfWidth = DOOR.width / 2 + DOOR.trimWidth

  const frontBaseboards = [
    {
      start: -width / 2,
      end: DOOR.closetX - doorHalfWidth,
    },
    {
      start: DOOR.closetX + doorHalfWidth,
      end: DOOR.entranceX - doorHalfWidth,
    },
    {
      start: DOOR.entranceX + doorHalfWidth,
      end: width / 2,
    },
  ]

  const outletHeight = 0.3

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
        <meshStandardMaterial

          map={carpetTexture}
          roughness={1}
          metalness={0}

        />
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

        {/* Baseboard */}
        <Baseboard length={width} />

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

        {/* Front wall baseboards */}
        {frontBaseboards.map(({ start, end }) => (
          <group
            key={start}
            position={[(start + end) / 2, 0, 0]}
            rotation={[0, Math.PI, 0]}
          >
            <Baseboard length={end - start} />
          </group>
        ))}

        {/* Bedroom entrance */}
        <Door position={[DOOR.entranceX, 0, -0.025]} />

        {/* Closet entrance */}
        <Door position={[DOOR.closetX, 0, -0.025]} />

        {/* Bedroom light switch */}
        <group
          position={[
            DOOR.entranceX - doorHalfWidth - 0.15,
            1.15,
            0,
          ]}
          rotation={[0, Math.PI, 0]}
        >
          <LightSwitch />
        </group>

        {/* Closet light switch */}
        <group
          position={[
            DOOR.closetX + doorHalfWidth + 0.15,
            1.15,
            0,
          ]}
          rotation={[0, Math.PI, 0]}
        >
          <LightSwitch />
        </group>

        {/* Piano outlet */}
        <group
          position={[0.35, outletHeight, 0]}
          rotation={[0, Math.PI, 0]}
        >
          <Outlet />
        </group>

        {/* Air vent */}
        <group
          position={[0.15, height - 0.32, 0]}
          rotation={[0, Math.PI, 0]}
        >
          <AirVent />
        </group>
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

        {/* Baseboard */}
        <group rotation={[0, Math.PI / 2, 0]}>
          <Baseboard length={depth - BASEBOARD.depth * 2} />
        </group>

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

        {/* Desk outlet */}
        <group
          position={[0, outletHeight, 0.73]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <Outlet />
        </group>
      </group>

      {/* Right wall */}
      <group
        ref={rightWall}
        position={[width / 2, 0, 0]}
      >
        {/* Wall */}
        <mesh position={[thickness / 2, height / 2, 0]}>
          <boxGeometry args={[thickness, height, depth]} />
          <meshStandardMaterial color="#E8D6BF" />
        </mesh>

        {/* Baseboard */}
        <group rotation={[0, -Math.PI / 2, 0]}>
          <Baseboard length={depth - BASEBOARD.depth * 2} />
        </group>

        {/* Mirror outlet */}
        <group
          position={[0, outletHeight, 1.65]}
          rotation={[0, -Math.PI / 2, 0]}
        >
          <Outlet />
        </group>
      </group>

      {/* Floor vent behind lounge chair */}
      <group
        position={[-width / 2 + 0.2, 0, -depth / 2 + 0.35]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <FloorVent />
      </group>
    </group>
  )
}
