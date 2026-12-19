import Room from '../components/Room'
import FurnitureBlock from '../components/FurnitureBlock'
import { ROOM, BED } from '../constants/dimensions'

export default function BedroomScene() {
  return (
    <group>
      <Room />

      {/* Bunk bed */}
      <FurnitureBlock
        size={[BED.width, BED.height, BED.depth]}
        position={[
          ROOM.width / 2 - BED.width / 2,
          BED.height / 2,
          -ROOM.depth / 2 + BED.depth / 2 + 0.2,
        ]}
        color="#C47B3D"
      />
    </group>
  )
}