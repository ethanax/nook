export default function Mouse() {
  return (
    <group position={[0, 0.009, 0]}>
      {/* Low rubber base and domed shell */}
      <mesh scale={[0.034, 0.009, 0.059]} castShadow>
        <sphereGeometry args={[1, 40, 16]} />
        <meshStandardMaterial color="#080808" roughness={0.85} />
      </mesh>
      <mesh scale={[0.034, 0.03, 0.059]} castShadow>
        <sphereGeometry args={[1, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#19191b" roughness={0.48} />
      </mesh>

      {/* Button split follows the front half of the shell */}
      <mesh rotation={[0, Math.PI / 2, 0]} scale={[0.059, 0.03, 0.034]}>
        <torusGeometry args={[1, 0.022, 8, 24, Math.PI / 2]} />
        <meshStandardMaterial color="#050505" />
      </mesh>
      <mesh position={[0, 0.024, -0.024]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.007, 24]} />
        <meshStandardMaterial color="#555559" roughness={0.7} />
      </mesh>
    </group>
  )
}
