import { MathUtils } from 'three'
import Room from '../components/Room'
import Desk from '../components/furniture/Desk'
import Bookshelf from '../components/furniture/Bookshelf'
import BunkBed from '../components/furniture/BunkBed'
import OfficeChair from '../components/furniture/OfficeChair'
import LoungeChair from '../components/furniture/LoungeChair'
import Ottoman from '../components/furniture/Ottoman'
import DigitalPiano from '../components/furniture/DigitalPiano'
import FloorMirror from '../components/furniture/FloorMirror'
import Monitor from '../components/accessories/Monitor'
import Keyboard from '../components/accessories/Keyboard'
import Mouse from '../components/accessories/Mouse'
import PhotoBooth from '../components/accessories/PhotoBooth'
import Laptop from '../components/accessories/Laptop'

import {
  ROOM,
  BED,
  DESK,
  BOOKSHELF,
  OFFICE_CHAIR,
  LOUNGE_CHAIR,
  KEYBOARD,
  MIRROR,
} from '../constants/dimensions'

export default function BedroomScene() {

  const loungeAngle = MathUtils.degToRad(35)
  const ottomanDistance = 0.95
  const mirrorAngle = MathUtils.degToRad(7)

  return (
    <group>
      <Room />

      {/* Bunk bed */}
      <group
        position={[
          ROOM.width / 2 - BED.width / 2,
          0,
          -ROOM.depth / 2 + BED.depth / 2 + 0.2,
        ]}
        rotation={[0, MathUtils.degToRad(-90), 0]}
      >
        <BunkBed />
      </group>

      {/* Workspace */}
      <group
        position={[-ROOM.width / 2, 0, 0.73]}
        rotation={[0, MathUtils.degToRad(90), 0]}
      >
        {/* Desk */}
        <group position={[0, 0, DESK.depth / 2]}>
          <Desk />

          {/* Desktop accessories */}
          <group position={[0, DESK.height, 0]}>
            <group position={[0, 0, -0.18]}>
              <Monitor />
            </group>
            <group position={[0, 0, 0.12]}>
              <Keyboard />
            </group>
            <group position={[0.27, 0, 0.12]}>
              <Mouse />
            </group>
            <group
              position={[-0.47, 0, 0.08]}
              rotation={[0, MathUtils.degToRad(12), 0]}
            >
              <Laptop />
            </group>
            <group position={[-0.54, 0, -0.155]} rotation={[0, MathUtils.degToRad(7), 0]}>
              <PhotoBooth />
            </group>
          </group>
        </group>

        {/* Bookshelf */}
        <group
          position={[
            DESK.width / 2 + BOOKSHELF.width / 2 + 0.05,
            0,
            BOOKSHELF.depth / 2,
          ]}
        >
          <Bookshelf />
        </group>

        {/* Office chair */}
        <group
          position={[
            0,
            0,
            DESK.depth + OFFICE_CHAIR.depth / 2 + 0.1,
          ]}
        >
          <OfficeChair />
        </group>
      </group>

      {/* Lounge area */}
      <group
        position={[
          -ROOM.width / 2 +
          BOOKSHELF.depth +
          0.05 +
          LOUNGE_CHAIR.width / 2,
          0,
          -ROOM.depth / 2 +
          LOUNGE_CHAIR.depth / 2 +
          0.36,
        ]}
        rotation={[0, loungeAngle, 0]}
      >
        {/* Recliner */}
        <LoungeChair />

        {/* Ottoman */}
        <group position={[0, 0, ottomanDistance]}>
          <Ottoman />
        </group>
      </group>

      {/* Digital piano */}
      <group
        position={[
          0.35,
          0,
          ROOM.depth / 2 - KEYBOARD.depth / 2,
        ]}
        rotation={[0, MathUtils.degToRad(180), 0]}
      >
        <DigitalPiano />
      </group>

      {/* Floor mirror */}
      <group
        position={[
          ROOM.width / 2
          - MIRROR.height * Math.sin(mirrorAngle)
          - MIRROR.depth / 2,
          MIRROR.depth / 2 * Math.sin(mirrorAngle),
          1.15,
        ]}
        rotation={[0, MathUtils.degToRad(-90), 0]}
      >
        <group rotation={[-mirrorAngle, 0, 0]}>
          <FloorMirror />
        </group>
      </group>
    </group>
  )
}
