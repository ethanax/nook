import { useLayoutEffect, useMemo, useRef } from 'react'
import { RoundedBox } from '@react-three/drei'
import { CanvasTexture, Color, InstancedMesh, Matrix4, SRGBColorSpace } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { MONITOR_KEYBOARD } from '../../constants/dimensions'
import { KEYBOARD_ROWS } from '../../keyboarddata'

const { pitch, gap, bezel, caseHeight, keyHeight } = MONITOR_KEYBOARD
const rowWidths = KEYBOARD_ROWS.map(row =>
  row.reduce((sum, key) => sum + (key.width ?? 1), 0) * pitch
)
const width = Math.max(...rowWidths)
const depth = KEYBOARD_ROWS.length * pitch
const keys = KEYBOARD_ROWS.flatMap((row, index) => {
  let left = -rowWidths[index] / 2
  return row.map(key => {
    const span = (key.width ?? 1) * pitch
    const x = left + span / 2
    left += span
    return { ...key, x, z: (index + 0.5) * pitch - depth / 2, span }
  })
})

// Draw all legends on one transparent layer, with the number row at the back.
function createLegends() {
  const canvas = document.createElement('canvas')
  canvas.width = 1536
  canvas.height = Math.round(canvas.width * depth / width)
  const ctx = canvas.getContext('2d')!
  const scale = canvas.width / width
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#FFFFFF'
  for (const { label, x, z } of keys) {
    if (label === 'Space') continue
    ctx.font = `600 ${label.length === 1 ? 32 : 22}px sans-serif`
    ctx.fillText(label, canvas.width / 2 + x * scale, canvas.height / 2 + z * scale)
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export default function Keyboard() {
  const caps = useRef<InstancedMesh>(null!)
  const legends = useMemo(() => createLegends(), [])
  const geometry = useMemo(() =>
    new RoundedBoxGeometry(pitch - gap, keyHeight, pitch - gap, 2, 0.0015), [])

  useLayoutEffect(() => {
    const mesh = caps.current
    const matrix = new Matrix4()
    keys.forEach(({ x, z, span, color }, i) => {
      matrix.makeScale((span - gap) / (pitch - gap), 1, 1)
      matrix.setPosition(x, caseHeight + keyHeight / 2, z)
      mesh.setMatrixAt(i, matrix)
      mesh.setColorAt(i, new Color(color ?? '#19191B'))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    return () => legends.dispose()
  }, [legends])

  return (
    <group>
      <RoundedBox
        args={[width + 2 * bezel, caseHeight, depth + 2 * bezel]}
        position-y={caseHeight / 2}
        radius={0.004}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#0C0C0E" roughness={0.65} />
      </RoundedBox>
      <instancedMesh ref={caps} args={[geometry, undefined, keys.length]} castShadow receiveShadow>
        <meshStandardMaterial roughness={0.72} />
      </instancedMesh>
      <mesh rotation-x={-Math.PI / 2} position-y={caseHeight + keyHeight + 0.0001}>
        <planeGeometry args={[width, depth]} />
        <meshBasicMaterial map={legends} toneMapped={false} transparent depthWrite={false} />
      </mesh>
    </group>
  )
}
