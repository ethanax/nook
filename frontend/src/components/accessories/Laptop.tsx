import { Shape } from 'three'
import { LAPTOP } from '../../constants/dimensions'

const { width, depth, height } = LAPTOP
const lidHeight = 0.0035
const seamHeight = 0.0005
const baseHeight = height - lidHeight - seamHeight
const bevel = 0.0006
const starlight = { color: '#EBDDC8', metalness: 0.38, roughness: 0.32 }

// The corners are much wider than the bevel along the aluminum edges.
const x = width / 2 - bevel
const y = depth / 2 - bevel
const r = 0.012
const outline = new Shape()
outline.moveTo(-x + r, -y)
outline.lineTo(x - r, -y)
outline.quadraticCurveTo(x, -y, x, -y + r)
outline.lineTo(x, y - r)
outline.quadraticCurveTo(x, y, x - r, y)
outline.lineTo(-x + r, y)
outline.quadraticCurveTo(-x, y, -x, y - r)
outline.lineTo(-x, -y + r)
outline.quadraticCurveTo(-x, -y, -x + r, -y)

function shell(thickness: number) {
  return {
    depth: thickness - 2 * bevel,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 8,
  }
}

const apple = new Shape()
apple.moveTo(0, 9)
apple.bezierCurveTo(-14, 16, -18, 0, -10, -11)
apple.bezierCurveTo(-5, -19, -4, -13, 0, -13)
apple.bezierCurveTo(5, -13, 7, -20, 14, -5)
apple.bezierCurveTo(8, -3, 7, 4, 13, 7)
apple.bezierCurveTo(9, 13, 4, 11, 0, 9)
const leaf = new Shape()
leaf.moveTo(0, 11)
leaf.bezierCurveTo(0, 15, 3, 19, 8, 19)
leaf.bezierCurveTo(8, 15, 5, 11, 0, 11)

export default function Laptop() {
  return (
    <group rotation={[-Math.PI / 2, 0, 0]}>
      <mesh position-z={bevel} castShadow receiveShadow>
        <extrudeGeometry args={[outline, shell(baseHeight)]} />
        <meshStandardMaterial {...starlight} />
      </mesh>
      <mesh position-z={baseHeight} castShadow
        receiveShadow>
        <extrudeGeometry args={[outline, { depth: seamHeight, bevelEnabled: false }]} />
        <meshStandardMaterial color="#514A43" />
      </mesh>
      <mesh position-z={height - lidHeight + bevel} castShadow receiveShadow>
        <extrudeGeometry args={[outline, shell(lidHeight)]} />
        <meshStandardMaterial {...starlight} />
      </mesh>
      {/* On a closed MacBook the leaf points toward the front edge. */}
      <mesh position-z={height + 0.0001} rotation-z={Math.PI} scale={0.0012} castShadow
        receiveShadow>
        <shapeGeometry args={[[apple, leaf]]} />
        <meshStandardMaterial color="#897866" metalness={0.65} roughness={0.14} />
      </mesh>
    </group>
  )
}
