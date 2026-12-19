export default function Cube() {
  return (
    <mesh> {/* Represents a 3d object in the scene */}
      <boxGeometry args={[1, 1, 1]} />  {/* defines the object's shape and dimensions (width, height, depth) */} 
      <meshStandardMaterial color="royalblue" />  {/*defines the object's appearance and response to light */}
    </mesh>
  )
}
