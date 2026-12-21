import { RoundedBox } from '@react-three/drei'
import { BED } from '../../constants/dimensions'
import BedStairs from './BedStairs'

export default function BunkBed() {
    const { width, height, depth } = BED

    const woodColor = '#C47B3D'

    const stairsWidth = 0.5
    const stepCount = 4
    const bedLength = depth - stairsWidth

    const lowerWidth = width
    const upperWidth = width - 0.44

    const frameThickness = 0.1
    const postThickness = 0.08

    const lowerFrameHeight = 0.28
    const upperFrameHeight = height - 0.42

    const bedCenterX = -stairsWidth / 2
    const upperCenterZ = -(lowerWidth - upperWidth) / 2

    const postOffset = bedLength / 2 - postThickness / 2

    const postPositions = [
        bedCenterX - postOffset,
        bedCenterX + postOffset,
    ]

    const rearPostZ = -lowerWidth / 2 + postThickness / 2
    const lowerFrontZ = lowerWidth / 2 - postThickness / 2

    const upperFrontZ = upperCenterZ + upperWidth / 2 - postThickness / 2

    const supportRise = upperFrameHeight - lowerFrameHeight
    const supportRun = lowerFrontZ - upperFrontZ

    const angledSupportLength = Math.hypot(
        supportRise,
        supportRun
    )

    const supportAngle = Math.atan2(
        supportRun,
        supportRise
    )

    const mattressThickness = 0.16
    const mattressLength = bedLength - postThickness * 2 - 0.02

    const lowerMattressWidth = lowerWidth - 0.12
    const upperMattressWidth = upperWidth - 0.12

    const mattressColor = '#F1E8D5'
    const pillowColor = '#FAF5EB'

    const pillowLength = 0.38
    const pillowHeight = 0.12
    const pillowWidth = 0.65

    const pillowX =
        bedCenterX - mattressLength / 2 + pillowLength / 2 + 0.04

    const mattresses = [
        {
            id: 'lower',
            width: lowerMattressWidth,
            frameHeight: lowerFrameHeight,
            z: 0,
        },
        {
            id: 'upper',
            width: upperMattressWidth,
            frameHeight: upperFrameHeight,
            z: upperCenterZ,
        },
    ]

    const blanketThickness = 0.055
    const blanketLength = mattressLength * 0.7

    const railHeight = 0.14
    const railThickness = 0.045
    const railLength = bedLength - postThickness * 2

    const railPositions = [
        upperFrameHeight + railHeight / 2,
        height - railHeight / 2 - 0.02,
    ]

    // Only the lower rails stop at the staircase upright.
    const landingZ = -lowerWidth / 2 + lowerWidth / stepCount
    const endRails = [
        { x: bedCenterX - postOffset, startZ: rearPostZ,
          levels: [lowerFrameHeight + 0.24, upperFrameHeight - 0.21] },
        { x: bedCenterX + postOffset, startZ: landingZ,
          levels: [lowerFrameHeight + 0.24, upperFrameHeight - 0.29] },
    ]

    const storageCount = 3
    const storageHeight = lowerFrameHeight - frameThickness
    const storageLength = bedLength - postThickness * 2
    const storageGap = 0.012

    const storageDrawerWidth = (storageLength - storageGap * (storageCount + 1)) / storageCount

    const storagePositions = Array.from(
        { length: storageCount },
        (_, index) =>
            bedCenterX -
            storageLength / 2 +
            storageGap +
            storageDrawerWidth / 2 +
            index * (storageDrawerWidth + storageGap)
    )

    return (
        <group>
            {/* Lower wooden platform */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[bedLength, frameThickness, lowerWidth]}
                position={[
                    bedCenterX,
                    lowerFrameHeight - frameThickness / 2,
                    0,
                ]}
                radius={0.012}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color={woodColor}
                    roughness={0.55}
                />
            </RoundedBox>

            {/* Upper wooden platform */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[bedLength, frameThickness, upperWidth]}
                position={[
                    bedCenterX,
                    upperFrameHeight - frameThickness / 2,
                    upperCenterZ,
                ]}
                radius={0.012}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color={woodColor}
                    roughness={0.55}
                />
            </RoundedBox>

            {/* Rear support posts */}
            {postPositions.map((x) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={x}
                    args={[postThickness, height, postThickness]}
                    position={[x, height / 2, rearPostZ]}
                    radius={0.008}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial
                        color={woodColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Lower front posts */}
            {postPositions.map((x) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={x}
                    args={[
                        postThickness,
                        lowerFrameHeight,
                        postThickness,
                    ]}
                    position={[
                        x,
                        lowerFrameHeight / 2,
                        lowerFrontZ,
                    ]}
                    radius={0.008}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial
                        color={woodColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Angled front supports */}
            {postPositions.map((x) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={x}
                    args={[
                        postThickness,
                        angledSupportLength,
                        postThickness,
                    ]}
                    position={[
                        x,
                        (lowerFrameHeight + upperFrameHeight) / 2,
                        (lowerFrontZ + upperFrontZ) / 2,
                    ]}
                    rotation={[-supportAngle, 0, 0]}
                    radius={0.008}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial
                        color={woodColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Upper front posts */}
            {postPositions.map((x) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={x}
                    args={[
                        postThickness,
                        height - upperFrameHeight,
                        postThickness,
                    ]}
                    position={[
                        x,
                        (height + upperFrameHeight) / 2,
                        upperFrontZ,
                    ]}
                    radius={0.008}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial
                        color={woodColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Mattresses */}
            {mattresses.map((mattress) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={mattress.id}
                    args={[
                        mattressLength,
                        mattressThickness,
                        mattress.width,
                    ]}
                    position={[
                        bedCenterX,
                        mattress.frameHeight + mattressThickness / 2,
                        mattress.z,
                    ]}
                    radius={0.045}
                    smoothness={4}
                    bevelSegments={4}
                >
                    <meshStandardMaterial
                        color={mattressColor}
                        roughness={0.95}
                    />
                </RoundedBox>
            ))}

            {/* Pillows */}
            {mattresses.map((mattress) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={mattress.id}
                    args={[
                        pillowLength,
                        pillowHeight,
                        pillowWidth,
                    ]}
                    position={[
                        pillowX,
                        mattress.frameHeight +
                        mattressThickness +
                        pillowHeight / 2,
                        mattress.z,
                    ]}
                    radius={0.055}
                    smoothness={5}
                    bevelSegments={4}
                >
                    <meshStandardMaterial
                        color={pillowColor}
                        roughness={1}
                    />
                </RoundedBox>
            ))}

            {/* Blankets */}
            {mattresses.map((mattress) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={mattress.id}
                    args={[
                        blanketLength,
                        blanketThickness,
                        mattress.width + 0.02,
                    ]}
                    position={[
                        bedCenterX + (mattressLength - blanketLength) / 2,
                        mattress.frameHeight +
                        mattressThickness +
                        blanketThickness / 2,
                        mattress.z,
                    ]}
                    radius={0.025}
                    smoothness={4}
                    bevelSegments={3}
                >
                    <meshStandardMaterial
                        color={
                            mattress.id === 'lower'
                                ? '#D4C6AE'
                                : '#A8B39A'
                        }
                        roughness={1}
                    />
                </RoundedBox>
            ))}

            {/* Upper front guardrails */}
            {railPositions.map((y) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={y}
                    args={[railLength, railHeight, railThickness]}
                    position={[bedCenterX, y, upperFrontZ]}
                    radius={0.008}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial
                        color={woodColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Upper rear guardrails */}
            {[railPositions[0], height - railHeight / 2].map((y) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={y}
                    args={[railLength, railHeight, railThickness]}
                    position={[bedCenterX, y, rearPostZ]}
                    radius={0.008}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial
                        color={woodColor}
                        roughness={0.55}
                    />
                </RoundedBox>
            ))}

            {/* Horizontal boards between the end posts and sloping supports */}
            {endRails.map(({ x, startZ, levels }) => (
                <group key={x} position={[x, 0, 0]}>
                    {levels.map((y) => {
                        const rise = Math.min(y - lowerFrameHeight, supportRise)
                        const endZ = lowerFrontZ - rise * supportRun / supportRise
                        return (
                            <RoundedBox
                                castShadow
                                receiveShadow
                                key={y}
                                args={[railThickness, railHeight, endZ - startZ]}
                                position={[0, y, (startZ + endZ) / 2]}
                                radius={0.008}
                                smoothness={2}
                                bevelSegments={2}
                            >
                                <meshStandardMaterial color={woodColor} roughness={0.55} />
                            </RoundedBox>
                        )
                    })}
                </group>
            ))}

            {/* Stair-side rails span the entire upper bunk to the wall-side post. */}
            {railPositions.map((y) => (
                <RoundedBox
                    castShadow
                    receiveShadow
                    key={y}
                    args={[railThickness, railHeight, upperWidth - 2 * postThickness]}
                    position={[bedCenterX + postOffset, y, upperCenterZ]}
                    radius={0.008}
                    smoothness={2}
                    bevelSegments={2}
                >
                    <meshStandardMaterial color={woodColor} roughness={0.55} />
                </RoundedBox>
            ))}

            {/* Landing upright below the upper platform */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[postThickness, supportRise - frameThickness, postThickness]}
                position={[
                    bedCenterX + postOffset,
                    (lowerFrameHeight + upperFrameHeight - frameThickness) / 2,
                    landingZ,
                ]}
                radius={0.008}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial color={woodColor} roughness={0.55} />
            </RoundedBox>

            {/* Upper headboard */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[
                    postThickness,
                    height - upperFrameHeight,
                    upperWidth - postThickness * 2,
                ]}
                position={[
                    bedCenterX - postOffset,
                    (height + upperFrameHeight) / 2,
                    upperCenterZ,
                ]}
                radius={0.008}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color={woodColor}
                    roughness={0.55}
                />
            </RoundedBox>

            {/* Built-in staircase */}
            <group
                position={[
                    depth / 2 - stairsWidth / 2,
                    0,
                    0,
                ]}
            >
                <BedStairs
                    stepCount={stepCount}
                    panelHeight={height}
                    width={stairsWidth}
                    height={upperFrameHeight}
                    depth={lowerWidth}
                    woodColor={woodColor}
                />
            </group>

            {/* Under-bed storage body */}
            <RoundedBox
                castShadow
                receiveShadow
                args={[
                    storageLength,
                    storageHeight,
                    lowerWidth - 0.06,
                ]}
                position={[
                    bedCenterX,
                    storageHeight / 2,
                    -0.03,
                ]}
                radius={0.006}
                smoothness={2}
                bevelSegments={2}
            >
                <meshStandardMaterial
                    color="#A95F2C"
                    roughness={0.6}
                />
            </RoundedBox>

            {/* Under-bed drawers */}
            {storagePositions.map((x) => (
                <group
                    key={x}
                    position={[
                        x,
                        storageHeight / 2,
                        lowerWidth / 2 - 0.06,
                    ]}
                >
                    <RoundedBox
                        castShadow
                        receiveShadow
                        args={[
                            storageDrawerWidth,
                            storageHeight - 0.02,
                            0.025,
                        ]}
                        position={[0, 0, 0.0125]}
                        radius={0.006}
                        smoothness={2}
                        bevelSegments={2}
                    >
                        <meshStandardMaterial
                            color={woodColor}
                            roughness={0.55}
                        />
                    </RoundedBox>

                    {/* Drawer handle detail */}
                    <RoundedBox
                        castShadow
                        receiveShadow
                        args={[0.16, 0.035, 0.006]}
                        position={[0, 0.02, 0.028]}
                        radius={0.003}
                        smoothness={2}
                        bevelSegments={2}
                    >
                        <meshStandardMaterial
                            color="#75401F"
                            roughness={0.8}
                        />
                    </RoundedBox>
                </group>
            ))}
        </group>
    )
}
