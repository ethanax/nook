import { MathUtils } from 'three'
import Room from '../components/Room'
import FurnitureBlock from '../components/FurnitureBlock'
import Desk from '../components/furniture/Desk'
import Bookshelf from '../components/furniture/Bookshelf'
import BunkBed from '../components/furniture/BunkBed'

import {
  ROOM,
  BED,
  DESK,
  BOOKSHELF,
  OFFICE_CHAIR,
  LOUNGE_CHAIR,
  OTTOMAN,
  KEYBOARD,
  MIRROR,
} from '../constants/dimensions'

export default function BedroomScene() {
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
        <FurnitureBlock
          size={[OFFICE_CHAIR.width, OFFICE_CHAIR.height, OFFICE_CHAIR.depth]}
          position={[
            0,
            OFFICE_CHAIR.height / 2,
            DESK.depth + OFFICE_CHAIR.depth / 2 + 0.1,
          ]}
          color="#A4AD83"
        />
      </group>

      {/* Lounge area */}
      <group
        position={[
          -ROOM.width / 2 + BOOKSHELF.depth + 0.05 + LOUNGE_CHAIR.width / 2,
          0,
          -ROOM.depth / 2 + LOUNGE_CHAIR.depth / 2 + 0.17,
        ]}
      >
        {/* Lounge chair */}
        <FurnitureBlock
          size={[LOUNGE_CHAIR.width, LOUNGE_CHAIR.height, LOUNGE_CHAIR.depth]}
          position={[0, LOUNGE_CHAIR.height / 2, 0]}
          color="#743737"
        />

        {/* Ottoman */}
        <FurnitureBlock
          size={[OTTOMAN.width, OTTOMAN.height, OTTOMAN.depth]}
          position={[0.77, OTTOMAN.height / 2, 0.73]}
          color="#743737"
        />
      </group>

      {/* Keyboard */}
      <group
        position={[0.35, 0, ROOM.depth / 2 - KEYBOARD.depth / 2]}
        rotation={[0, MathUtils.degToRad(180), 0]}
      >
        <FurnitureBlock
          size={[KEYBOARD.width, KEYBOARD.height, KEYBOARD.depth]}
          position={[0, KEYBOARD.height / 2, 0]}
          color="#BFC1C3"
        />
      </group>

      {/* Mirror */}
      <group
        position={[ROOM.width / 2 - MIRROR.depth / 2 - 0.025, 0, 1.15]}
        rotation={[0, MathUtils.degToRad(-90), 0]}
      >
        <FurnitureBlock
          size={[MIRROR.width, MIRROR.height, MIRROR.depth]}
          position={[0, MIRROR.height / 2, 0]}
          color="#29282C"
        />
      </group>
    </group>
  )
}
