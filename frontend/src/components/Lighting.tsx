export default function Lighting() {
    return (
        <>
            {/* Environmental lighting */}
            <hemisphereLight
                color="#FFF8ED"
                groundColor="#E3D3C1"
                intensity={1.85}
            />

            {/* Sunlight */}
            <directionalLight
                position={[-3, 6, -4]}
                intensity={1.55}
                color="#FFF1D6"
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-near={0.1}
                shadow-camera-far={20}
                shadow-camera-left={-5}
                shadow-camera-right={5}
                shadow-camera-top={5}
                shadow-camera-bottom={-5}
                shadow-bias={-0.0002}
                shadow-normalBias={0.015}
                shadow-radius={6}
            />
        </>
    )
}