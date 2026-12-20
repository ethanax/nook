interface PianoKeysProps {
    width: number
    depth: number
}

export default function PianoKeys({
    width,
    depth,
}: PianoKeysProps) {
    const whiteKeyCount = 36

    const whiteKeyWidth = width / whiteKeyCount
    const whiteKeyHeight = 0.025
    const keyGap = 0.0015

    const blackKeyPattern = [0, 1, 3, 4, 5]

    const blackKeyWidth = whiteKeyWidth * 0.58
    const blackKeyHeight = 0.027
    const blackKeyDepth = depth * 0.62

    const whiteKeys = Array.from(
        { length: whiteKeyCount },
        (_, index) => index
    )

    const blackKeys = whiteKeys.filter(
        (index) =>
            index < whiteKeyCount - 1 &&
            blackKeyPattern.includes(index % 7)
    )

    return (
        <group>
            {/* White keys */}
            {whiteKeys.map((index) => {
                const x =
                    -width / 2 +
                    whiteKeyWidth / 2 +
                    index * whiteKeyWidth

                return (
                    <mesh
                        key={index}
                        position={[
                            x,
                            whiteKeyHeight / 2,
                            0,
                        ]}
                    >
                        <boxGeometry
                            args={[
                                whiteKeyWidth - keyGap,
                                whiteKeyHeight,
                                depth,
                            ]}
                        />
                        <meshStandardMaterial
                            color="#FAFAF6"
                            roughness={0.35}
                        />
                    </mesh>
                )
            })}

            {/* Black keys */}
            {blackKeys.map((index) => {
                const x =
                    -width / 2 +
                    (index + 1) * whiteKeyWidth

                return (
                    <mesh
                        key={index}
                        position={[
                            x,
                            whiteKeyHeight + blackKeyHeight / 2,
                            -depth / 2 + blackKeyDepth / 2,
                        ]}
                    >
                        <boxGeometry
                            args={[
                                blackKeyWidth,
                                blackKeyHeight,
                                blackKeyDepth,
                            ]}
                        />
                        <meshStandardMaterial
                            color="#17181B"
                            roughness={0.3}
                        />
                    </mesh>
                )
            })}
        </group>
    )
}