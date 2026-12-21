import { CanvasTexture, Path, Shape, SRGBColorSpace } from 'three'

// Model in millimeters, with a narrow bevel around the front and back.
const shell = { depth: 132, bevelSize: 2, bevelThickness: 2, bevelSegments: 4 }
const finish = { color: '#f8f9ff', roughness: 0.36 }

function panel(bottom: number, top: number, lower: number, upper: number) {
  const shape = new Shape()
  shape.moveTo(-118 + lower, bottom)
  shape.lineTo(118 - lower, bottom)
  shape.quadraticCurveTo(118, bottom, 118, bottom + lower)
  shape.lineTo(118, top - upper)
  shape.quadraticCurveTo(118, top, 118 - upper, top)
  shape.lineTo(-118 + upper, top)
  shape.quadraticCurveTo(-118, top, -118, top - upper)
  shape.lineTo(-118, bottom + lower)
  shape.quadraticCurveTo(-118, bottom, -118 + lower, bottom)
  return shape
}

const printer = panel(2, 269, 13, 2)
const slot = new Path()
slot.absarc(-55, 203, 6, Math.PI / 2, -Math.PI / 2, false)
slot.absarc(55, 203, 6, -Math.PI / 2, Math.PI / 2, false)
slot.closePath()
printer.holes.push(slot)
const camera = panel(274, 482, 2, 13)

// Bake the light spill into the frame so it stays local to the faceplate.
function lightFrame() {
  const canvas = document.createElement('canvas')
  canvas.width = 960
  canvas.height = 848
  const ctx = canvas.getContext('2d')!
  ctx.scale(4, 4)
  ctx.beginPath()
  ctx.roundRect(10, 13, 220, 186, 14)
  ctx.shadowColor = '#43caff'
  ctx.shadowBlur = 26
  ctx.strokeStyle = '#89dcff'
  ctx.lineWidth = 4.5
  ctx.stroke()
  ctx.strokeStyle = '#faffff'
  ctx.lineWidth = 3
  ctx.stroke()
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

const frame = lightFrame()

export default function PhotoBooth() {
  return (
    <group scale={0.001}>
      <mesh position-z={-66} castShadow receiveShadow>
        <extrudeGeometry args={[printer, shell]} />
        <meshStandardMaterial {...finish} />
      </mesh>
      <mesh position={[0, 203, 62]}>
        <boxGeometry args={[128, 16, 2]} />
        <meshStandardMaterial color="#101014" />
      </mesh>
      <mesh position={[0, 271.5, 0]}>
        <boxGeometry args={[230, 3, 132]} />
        <meshStandardMaterial color="#55565c" />
      </mesh>
      <mesh position-z={-66} castShadow receiveShadow>
        <extrudeGeometry args={[camera, shell]} />
        <meshStandardMaterial {...finish} />
      </mesh>
      <mesh position={[0, 378, 68.3]}>
        <planeGeometry args={[240, 212]} />
        <meshBasicMaterial map={frame} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      {/* Lens barrel, retaining ring and convex glass */}
      <group position={[0, 390, 68]}>
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[14, 14.5, 4, 40]} />
          <meshStandardMaterial color="#16161a" />
        </mesh>
        <mesh position-z={2}>
          <torusGeometry args={[10, 1.4, 10, 40]} />
          <meshStandardMaterial color="#303034" metalness={0.4} />
        </mesh>
        <mesh position-z={2} scale={[7, 7, 2]}>
          <sphereGeometry args={[1, 32, 16]} />
          <meshPhysicalMaterial color="#232039" roughness={0.13} clearcoat={1} />
        </mesh>
        <mesh position={[-2, 2, 3.8]}>
          <sphereGeometry args={[0.85, 12, 8]} />
          <meshBasicMaterial color="#aebbe4" />
        </mesh>
      </group>

      {/* Shutter button */}
      <group position={[-80, 484, 24]}>
        <mesh position-y={2} castShadow>
          <cylinderGeometry args={[14, 14.5, 4, 32]} />
          <meshStandardMaterial color="#242428" />
        </mesh>
        <mesh position-y={10} castShadow>
          <cylinderGeometry args={[12, 12, 13, 32]} />
          <meshStandardMaterial color="#e2e6fa" roughness={0.25} />
        </mesh>
      </group>
    </group>
  )
}
